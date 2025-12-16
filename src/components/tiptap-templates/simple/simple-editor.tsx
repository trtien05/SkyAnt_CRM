"use client"

import * as React from "react"
import { EditorContent, EditorContext, useEditor } from "@tiptap/react"

// --- Tiptap Core Extensions ---
import { StarterKit } from "@tiptap/starter-kit"
import { Image } from "@tiptap/extension-image"
import { TaskItem, TaskList } from "@tiptap/extension-list"
import { TextAlign } from "@tiptap/extension-text-align"
import { Typography } from "@tiptap/extension-typography"
import { Highlight } from "@tiptap/extension-highlight"
import { Subscript } from "@tiptap/extension-subscript"
import { Superscript } from "@tiptap/extension-superscript"
import { Underline } from "@tiptap/extension-underline"
import { Selection } from "@tiptap/extensions"

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button"
import { Spacer } from "@/components/tiptap-ui-primitive/spacer"
import {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
} from "@/components/tiptap-ui-primitive/toolbar"

// --- Tiptap Node ---
import { ImageUploadNode } from "@/components/tiptap-node/image-upload-node/image-upload-node-extension"
import { HorizontalRule } from "@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node-extension"
import "@/components/tiptap-node/blockquote-node/blockquote-node.scss"
import "@/components/tiptap-node/code-block-node/code-block-node.scss"
import "@/components/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss"
import "@/components/tiptap-node/list-node/list-node.scss"
import "@/components/tiptap-node/image-node/image-node.scss"
import "@/components/tiptap-node/heading-node/heading-node.scss"
import "@/components/tiptap-node/paragraph-node/paragraph-node.scss"

// --- Tiptap UI ---
import { HeadingDropdownMenu } from "@/components/tiptap-ui/heading-dropdown-menu"
import { ImageUploadButton } from "@/components/tiptap-ui/image-upload-button"
import { ListDropdownMenu } from "@/components/tiptap-ui/list-dropdown-menu"
import { BlockquoteButton } from "@/components/tiptap-ui/blockquote-button"
import { CodeBlockButton } from "@/components/tiptap-ui/code-block-button"
import {
  ColorHighlightPopover,
  ColorHighlightPopoverContent,
  ColorHighlightPopoverButton,
} from "@/components/tiptap-ui/color-highlight-popover"
import {
  LinkPopover,
  LinkContent,
  LinkButton,
} from "@/components/tiptap-ui/link-popover"
import { MarkButton } from "@/components/tiptap-ui/mark-button"
import { TextAlignButton } from "@/components/tiptap-ui/text-align-button"
import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button"

// --- Icons ---
import { ArrowLeftIcon } from "@/components/tiptap-icons/arrow-left-icon"
import { HighlighterIcon } from "@/components/tiptap-icons/highlighter-icon"
import { LinkIcon } from "@/components/tiptap-icons/link-icon"

// --- Hooks ---
import { useIsMobile } from "@/hooks/use-mobile"
import { useWindowSize } from "@/hooks/use-window-size"
import { useCursorVisibility } from "@/hooks/use-cursor-visibility"

// --- Components ---

// --- Lib ---
import { handleImageUpload, MAX_FILE_SIZE } from "@/lib/tiptap-utils"

// --- Styles ---
import "@/components/tiptap-templates/simple/simple-editor.scss"


// Create a custom resizable image extension
const ResizableImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: element => element.getAttribute('width'),
        renderHTML: attributes => {
          if (!attributes.width) return {}
          return { width: attributes.width }
        },
      },
      height: {
        default: null,
        parseHTML: element => element.getAttribute('height'),
        renderHTML: attributes => {
          if (!attributes.height) return {}
          return { height: attributes.height }
        },
      },
    }
  },

  addNodeView() {
    return ({ node, editor, getPos }) => {
      const container = document.createElement('div')
      container.className = 'image-resize-container'
      container.style.position = 'relative'
      container.style.display = 'inline-block'
      container.style.maxWidth = '100%'
      container.style.margin = '20px auto'

      const img = document.createElement('img')
      img.src = node.attrs.src
      img.alt = node.attrs.alt || ''
      img.title = node.attrs.title || ''
      img.style.maxWidth = '100%'
      img.style.height = 'auto'
      img.style.display = 'block'
      img.style.borderRadius = '4px'

      if (node.attrs.width) {
        img.style.width = node.attrs.width + 'px'
      }

      container.appendChild(img)

      // Add resize handles only in edit mode
      if (editor.isEditable) {
        const createHandle = (position: 'e' | 'w') => {
          const handle = document.createElement('div')
          handle.className = `resize-handle resize-handle-${position}`
          handle.style.position = 'absolute'
          handle.style.width = '12px'
          handle.style.height = '12px'
          handle.style.background = '#3b82f6'
          handle.style.border = '2px solid white'
          handle.style.borderRadius = '50%'
          handle.style.cursor = 'ew-resize'
          handle.style.zIndex = '10'
          handle.style.opacity = '0'
          handle.style.transition = 'opacity 0.2s, transform 0.2s'
          handle.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)'

          if (position === 'e') {
            handle.style.right = '-6px'
            handle.style.top = '50%'
            handle.style.transform = 'translateY(-50%)'
          } else {
            handle.style.left = '-6px'
            handle.style.top = '50%'
            handle.style.transform = 'translateY(-50%)'
          }

          return handle
        }

        const handleE = createHandle('e')
        const handleW = createHandle('w')

        let startX: number
        let startWidth: number

        const onMouseDown = (e: MouseEvent, isRight: boolean) => {
          e.preventDefault()
          e.stopPropagation()
          startX = e.clientX
          startWidth = img.offsetWidth

          const onMouseMove = (e: MouseEvent) => {
            const diff = isRight ? e.clientX - startX : startX - e.clientX
            const newWidth = Math.max(100, Math.min(startWidth + diff, 1200))
            img.style.width = newWidth + 'px'
          }

          const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove)
            document.removeEventListener('mouseup', onMouseUp)

            // Update the node attributes
            if (typeof getPos === 'function') {
              const pos = getPos()
              if (pos !== undefined) {
                editor.chain().focus().setNodeSelection(pos).updateAttributes('image', {
                  width: img.offsetWidth
                }).run()
              }
            }
          }

          document.addEventListener('mousemove', onMouseMove)
          document.addEventListener('mouseup', onMouseUp)
        }

        handleE.addEventListener('mousedown', (e) => onMouseDown(e, true))
        handleW.addEventListener('mousedown', (e) => onMouseDown(e, false))

        container.appendChild(handleE)
        container.appendChild(handleW)

        // Add hover effects
        container.addEventListener('mouseenter', () => {
          img.style.boxShadow = '0 0 0 2px #3b82f6'
          handleE.style.opacity = '1'
          handleW.style.opacity = '1'
        })

        container.addEventListener('mouseleave', () => {
          img.style.boxShadow = 'none'
          handleE.style.opacity = '0'
          handleW.style.opacity = '0'
        })

        // Handle hover on handles
        handleE.addEventListener('mouseenter', () => {
          handleE.style.transform = 'translateY(-50%) scale(1.2)'
        })
        handleE.addEventListener('mouseleave', () => {
          handleE.style.transform = 'translateY(-50%) scale(1)'
        })

        handleW.addEventListener('mouseenter', () => {
          handleW.style.transform = 'translateY(-50%) scale(1.2)'
        })
        handleW.addEventListener('mouseleave', () => {
          handleW.style.transform = 'translateY(-50%) scale(1)'
        })
      }

      return {
        dom: container,
        update: (updatedNode) => {
          if (updatedNode.type.name !== 'image') return false
          img.src = updatedNode.attrs.src
          img.alt = updatedNode.attrs.alt || ''
          img.title = updatedNode.attrs.title || ''
          if (updatedNode.attrs.width) {
            img.style.width = updatedNode.attrs.width + 'px'
          }
          return true
        },
        destroy: () => {
          container.remove()
        }
      }
    }
  }
})

// Function to parse HTML content from string format
const parseHTMLContent = (content: string): string => {
  if (!content) return '';

  // If content is already HTML (starts with < and ends with >), return as is
  if (content.trim().startsWith('<') && content.trim().endsWith('>')) {
    return content;
  }

  // If content is wrapped in quotes, remove them
  if (content.startsWith('"') && content.endsWith('"')) {
    content = content.slice(1, -1);
  }

  // If content is escaped JSON string, try to parse it
  try {
    if (content.includes('\\') || (content.startsWith('"') && content.endsWith('"'))) {
      content = JSON.parse('"' + content.replace(/"/g, '\\"') + '"');
    }
  } catch (e) {
    console.error("Failed to parse content:", e);
    // If parsing fails, continue with original content
  }

  // Handle common escape sequences
  content = content
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\\/g, '\\');

  return content;
};

const MainToolbarContent = ({
  onHighlighterClick,
  onLinkClick,
  isMobile,
}: {
  onHighlighterClick: () => void
  onLinkClick: () => void
  isMobile: boolean
}) => {
  return (
    <>
      <Spacer />

      <ToolbarGroup>
        <UndoRedoButton action="undo" />
        <UndoRedoButton action="redo" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <HeadingDropdownMenu levels={[1, 2, 3, 4]} portal={isMobile} />
        <ListDropdownMenu
          types={["bulletList", "orderedList", "taskList"]}
          portal={isMobile}
        />
        <BlockquoteButton />
        <CodeBlockButton />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type="bold" />
        <MarkButton type="italic" />
        <MarkButton type="strike" />
        <MarkButton type="code" />
        <MarkButton type="underline" />
        {!isMobile ? (
          <ColorHighlightPopover />
        ) : (
          <ColorHighlightPopoverButton onClick={onHighlighterClick} />
        )}
        {!isMobile ? <LinkPopover /> : <LinkButton onClick={onLinkClick} />}
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <MarkButton type="superscript" />
        <MarkButton type="subscript" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <TextAlignButton align="left" />
        <TextAlignButton align="center" />
        <TextAlignButton align="right" />
        <TextAlignButton align="justify" />
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup>
        <ImageUploadButton text="Add" />
      </ToolbarGroup>

      <Spacer />

      {isMobile && <ToolbarSeparator />}

    </>
  )
}

const MobileToolbarContent = ({
  type,
  onBack,
}: {
  type: "highlighter" | "link"
  onBack: () => void
}) => (
  <>
    <ToolbarGroup>
      <Button data-style="ghost" onClick={onBack}>
        <ArrowLeftIcon className="tiptap-button-icon" />
        {type === "highlighter" ? (
          <HighlighterIcon className="tiptap-button-icon" />
        ) : (
          <LinkIcon className="tiptap-button-icon" />
        )}
      </Button>
    </ToolbarGroup>

    <ToolbarSeparator />

    {type === "highlighter" ? (
      <ColorHighlightPopoverContent />
    ) : (
      <LinkContent />
    )}
  </>
)

export function SimpleEditor({ init, setContent, setImageContents }:
  {
    init?: string,
    setContent: (content: string) => void,
    setImageContents: React.Dispatch<React.SetStateAction<string[]>>
  }) {
  const isMobile = useIsMobile()
  const { height } = useWindowSize()
  const [mobileView, setMobileView] = React.useState<
    "main" | "highlighter" | "link"
  >("main")
  const toolbarRef = React.useRef<HTMLDivElement>(null)

  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        autocomplete: "off",
        autocorrect: "off",
        autocapitalize: "off",
        "aria-label": "Main content area, start typing to enter text.",
        class: "simple-editor",
      },
    },
    extensions: [
      StarterKit.configure({
        horizontalRule: false,
        link: {
          openOnClick: false,
          enableClickSelection: true,
        },
      }),
      HorizontalRule,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Highlight.configure({ multicolor: true }),
      ResizableImage,
      Typography,
      Superscript,
      Subscript,
      Underline,
      Selection,
      ImageUploadNode.configure({
        accept: "image/*",
        maxSize: MAX_FILE_SIZE,
        limit: 3,
        upload: async (file: File) => {
          const url = await handleImageUpload(file)
          setImageContents((prev: string[]) => [...prev, url])
          return url
        },
        onError: (error) => console.error("Upload failed:", error),
      }),
    ],
    content: init ? parseHTMLContent(init) : ``,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  })

  const rect = useCursorVisibility({
    editor,
    overlayHeight: toolbarRef.current?.getBoundingClientRect().height ?? 0,
  })

  // Update editor content when init prop changes
  React.useEffect(() => {
    if (editor && init) {
      const parsedContent = parseHTMLContent(init);
      const currentContent = editor.getHTML();

      // Only update if content is different to avoid unnecessary re-renders
      if (parsedContent !== currentContent) {
        editor.commands.setContent(parsedContent, { emitUpdate: false });
      }
    }
  }, [editor, init]);

  React.useEffect(() => {
    if (!isMobile && mobileView !== "main") {
      setMobileView("main")
    }
  }, [isMobile, mobileView])

  return (
    <div className="simple-editor-wrapper">
      <EditorContext.Provider value={{ editor }}>
        <Toolbar
          ref={toolbarRef}
          style={{
            ...(isMobile
              ? {
                bottom: `calc(100% - ${height - rect.y}px)`,
              }
              : {}),
          }}
        >
          {mobileView === "main" ? (
            <MainToolbarContent
              onHighlighterClick={() => setMobileView("highlighter")}
              onLinkClick={() => setMobileView("link")}
              isMobile={isMobile}
            />
          ) : (
            <MobileToolbarContent
              type={mobileView === "highlighter" ? "highlighter" : "link"}
              onBack={() => setMobileView("main")}
            />
          )}
        </Toolbar>
        <EditorContent
          editor={editor}
          role="presentation"
          className="simple-editor-content"
        />
      </EditorContext.Provider>
    </div>
  )
}
