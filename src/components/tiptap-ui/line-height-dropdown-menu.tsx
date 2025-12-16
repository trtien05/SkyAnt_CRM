"use client"

import * as React from "react"
import { EditorContext } from "@tiptap/react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/tiptap-ui-primitive/dropdown-menu"
import { Button } from "@/components/tiptap-ui-primitive/button"
import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon"

const LINE_HEIGHTS = [
    { label: "Hẹp", value: "1.0" },
    { label: "Vừa", value: "1.15" },
    { label: "Mặc định", value: "1.5" },
    { label: "Rộng", value: "1.75" },
    { label: "Rất rộng", value: "2.0" },
    { label: "Cực rộng", value: "2.5" },
]

export interface LineHeightDropdownMenuProps {
    portal?: boolean
}

export function LineHeightDropdownMenu({
    portal = false,
}: LineHeightDropdownMenuProps) {
    const { editor } = React.useContext(EditorContext)

    if (!editor) {
        return null
    }

    const currentLineHeight = editor.getAttributes("paragraph").lineHeight || "1.5"
    const currentLabel = LINE_HEIGHTS.find(lh => lh.value === currentLineHeight)?.label || "Giãn dòng"

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button data-style="ghost" data-state={portal ? "disabled" : "enabled"}>
                    <span style={{ fontSize: "10px" }}>{currentLabel}</span>
                    <ChevronDownIcon className="tiptap-button-icon" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="start"
                sideOffset={8}
                style={{ backgroundColor: 'white', paddingLeft: '8px', paddingRight: '8px' }}
                {...(portal ? { container: document.body } : {})}
            >
                {LINE_HEIGHTS.map((lineHeight) => (
                    <DropdownMenuItem
                        key={lineHeight.value}
                        onClick={() => {
                            editor.commands.setLineHeight(lineHeight.value)
                        }}
                        data-active={currentLineHeight === lineHeight.value}
                    >
                        <span>{lineHeight.label}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
