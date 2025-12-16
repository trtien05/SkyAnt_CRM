"use client";

import React, { useState, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Highlight from "@tiptap/extension-highlight";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";

// Table extensions
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import "../styles/tiptap.css";

// Import Ant Design icons
import {
    BoldOutlined,
    ItalicOutlined,
    UnderlineOutlined,
    StrikethroughOutlined,
    OrderedListOutlined,
    UnorderedListOutlined,
    AlignLeftOutlined,
    AlignCenterOutlined,
    AlignRightOutlined,
    PictureOutlined,
    TableOutlined,
    LinkOutlined,
    HighlightOutlined,
    UndoOutlined,
    RedoOutlined,
    ClearOutlined,
    CodeOutlined,
    FontColorsOutlined,
    UploadOutlined
} from "@ant-design/icons";
import { Button, Divider, Space, ColorPicker, Input, Modal, message, Upload } from "antd";

type Props = {
    onChange: (content: string) => void;
    value?: string;
    placeholder?: string;
    height?: number;
    onImageUpload?: (file: File) => Promise<string>; // Returns the uploaded image URL
};

export default function Editor({ onChange, value, placeholder = "Nhập nội dung bài viết...", height = 400, onImageUpload }: Props) {
    const [linkModalOpen, setLinkModalOpen] = useState(false);
    const [linkUrl, setLinkUrl] = useState("");
    const [linkText, setLinkText] = useState("");
    const [imageUploading, setImageUploading] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3, 4, 5, 6],
                },
            }),
            Image.configure({
                HTMLAttributes: {
                    class: 'editor-image',
                },
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'editor-link',
                },
            }),
            Highlight.configure({
                multicolor: true,
            }),
            TextStyle,
            Color,
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: value || `<p>${placeholder}</p>`,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        immediatelyRender: false,
    });

    useEffect(() => {
        if (editor && value !== undefined && value !== editor.getHTML()) {
            editor.commands.setContent(value);
        }
    }, [editor, value]);

    if (!editor) return null;

    const addImageFromUrl = () => {
        const url = window.prompt("Nhập URL ảnh:");
        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    };

    const handleImageUpload = async (file: File) => {
        if (!onImageUpload) {
            message.error('Chức năng upload ảnh chưa được cấu hình!');
            return false;
        }

        // Check file type
        if (!file.type.startsWith('image/')) {
            message.error('Chỉ chấp nhận file hình ảnh!');
            return false;
        }

        // Check file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            message.error('Kích thước file không được vượt quá 10MB!');
            return false;
        }

        try {
            setImageUploading(true);
            const imageUrl = await onImageUpload(file);
            editor.chain().focus().setImage({ src: imageUrl }).run();
            message.success('Upload ảnh thành công!');
        } catch (error) {
            console.error('Upload error:', error);
            message.error('Upload ảnh thất bại!');
        } finally {
            setImageUploading(false);
        }

        return false; // Prevent default upload behavior
    };

    const getBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
        });

    const handleImageFromFile = async (file: File) => {
        try {
            // If no upload handler provided, use base64 as fallback
            if (!onImageUpload) {
                const base64 = await getBase64(file);
                editor.chain().focus().setImage({ src: base64 }).run();
                message.success('Ảnh đã được thêm vào editor!');
                return;
            }

            await handleImageUpload(file);
        } catch (error) {
            console.error('Image handling error:', error);
            message.error('Có lỗi xảy ra khi xử lý ảnh!');
        }
    };

    const addTable = () => {
        editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
            .run();
    };

    const addLink = () => {
        const { from, to } = editor.state.selection;
        const selectedText = editor.state.doc.textBetween(from, to);

        if (selectedText) {
            setLinkText(selectedText);
        }
        setLinkModalOpen(true);
    };

    const insertLink = () => {
        if (!linkUrl) {
            message.error("Vui lòng nhập URL!");
            return;
        }

        if (linkText && !editor.state.selection.empty) {
            // If text is selected, just add link to selection
            editor.chain().focus().setLink({ href: linkUrl }).run();
        } else if (linkText) {
            // If no text selected but link text provided, insert new text with link
            editor.chain().focus().insertContent(`<a href="${linkUrl}">${linkText}</a>`).run();
        } else {
            // Just insert the URL as both text and link
            editor.chain().focus().insertContent(`<a href="${linkUrl}">${linkUrl}</a>`).run();
        }

        setLinkModalOpen(false);
        setLinkUrl("");
        setLinkText("");
    };

    const removeLink = () => {
        editor.chain().focus().unsetLink().run();
    };

    return (
        <div className="border rounded-md">
            {/* Comprehensive Toolbar */}
            <div className="border-b p-3 bg-gray-50">
                <Space wrap size="small">
                    {/* Undo/Redo */}
                    <Button
                        size="small"
                        icon={<UndoOutlined />}
                        onClick={() => editor.chain().focus().undo().run()}
                        disabled={!editor.can().undo()}
                        title="Hoàn tác"
                    />
                    <Button
                        size="small"
                        icon={<RedoOutlined />}
                        onClick={() => editor.chain().focus().redo().run()}
                        disabled={!editor.can().redo()}
                        title="Làm lại"
                    />

                    <Divider type="vertical" />

                    {/* Headings */}
                    <Button.Group size="small">
                        <Button
                            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                            type={editor.isActive('heading', { level: 1 }) ? 'primary' : 'default'}
                            title="Tiêu đề 1"
                        >
                            H1
                        </Button>
                        <Button
                            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                            type={editor.isActive('heading', { level: 2 }) ? 'primary' : 'default'}
                            title="Tiêu đề 2"
                        >
                            H2
                        </Button>
                        <Button
                            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                            type={editor.isActive('heading', { level: 3 }) ? 'primary' : 'default'}
                            title="Tiêu đề 3"
                        >
                            H3
                        </Button>
                    </Button.Group>

                    <Divider type="vertical" />

                    {/* Text Formatting */}
                    <Button
                        size="small"
                        icon={<BoldOutlined />}
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        type={editor.isActive('bold') ? 'primary' : 'default'}
                        title="Đậm"
                    />
                    <Button
                        size="small"
                        icon={<ItalicOutlined />}
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        type={editor.isActive('italic') ? 'primary' : 'default'}
                        title="Nghiêng"
                    />
                    <Button
                        size="small"
                        icon={<UnderlineOutlined />}
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        type={editor.isActive('underline') ? 'primary' : 'default'}
                        title="Gạch chân"
                    />
                    <Button
                        size="small"
                        icon={<StrikethroughOutlined />}
                        onClick={() => editor.chain().focus().toggleStrike().run()}
                        type={editor.isActive('strike') ? 'primary' : 'default'}
                        title="Gạch ngang"
                    />

                    <Divider type="vertical" />

                    {/* Text Color */}
                    <ColorPicker
                        size="small"
                        value={editor.getAttributes('textStyle').color || '#000000'}
                        onChange={(color) => {
                            editor.chain().focus().setColor(color.toHexString()).run();
                        }}
                    >
                        <Button size="small" icon={<FontColorsOutlined />} title="Màu chữ" />
                    </ColorPicker>

                    {/* Highlight */}
                    <ColorPicker
                        size="small"
                        value={editor.getAttributes('highlight').color || '#ffff00'}
                        onChange={(color) => {
                            editor.chain().focus().toggleHighlight({ color: color.toHexString() }).run();
                        }}
                    >
                        <Button
                            size="small"
                            icon={<HighlightOutlined />}
                            type={editor.isActive('highlight') ? 'primary' : 'default'}
                            title="Màu nền"
                        />
                    </ColorPicker>

                    <Divider type="vertical" />

                    {/* Alignment */}
                    <Button.Group size="small">
                        <Button
                            icon={<AlignLeftOutlined />}
                            onClick={() => editor.chain().focus().setTextAlign('left').run()}
                            type={editor.isActive({ textAlign: 'left' }) ? 'primary' : 'default'}
                            title="Căn trái"
                        />
                        <Button
                            icon={<AlignCenterOutlined />}
                            onClick={() => editor.chain().focus().setTextAlign('center').run()}
                            type={editor.isActive({ textAlign: 'center' }) ? 'primary' : 'default'}
                            title="Căn giữa"
                        />
                        <Button
                            icon={<AlignRightOutlined />}
                            onClick={() => editor.chain().focus().setTextAlign('right').run()}
                            type={editor.isActive({ textAlign: 'right' }) ? 'primary' : 'default'}
                            title="Căn phải"
                        />
                    </Button.Group>

                    <Divider type="vertical" />

                    {/* Lists */}
                    <Button
                        size="small"
                        icon={<UnorderedListOutlined />}
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                        type={editor.isActive('bulletList') ? 'primary' : 'default'}
                        title="Danh sách gạch đầu dòng"
                    />
                    <Button
                        size="small"
                        icon={<OrderedListOutlined />}
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        type={editor.isActive('orderedList') ? 'primary' : 'default'}
                        title="Danh sách đánh số"
                    />

                    <Divider type="vertical" />

                    {/* Link */}
                    <Button
                        size="small"
                        icon={<LinkOutlined />}
                        onClick={addLink}
                        type={editor.isActive('link') ? 'primary' : 'default'}
                        title="Thêm liên kết"
                    />
                    {editor.isActive('link') && (
                        <Button
                            size="small"
                            onClick={removeLink}
                            title="Xóa liên kết"
                        >
                            Xóa link
                        </Button>
                    )}

                    <Divider type="vertical" />

                    {/* Media */}
                    <Button.Group size="small">
                        <Upload
                            accept="image/*"
                            showUploadList={false}
                            beforeUpload={handleImageFromFile}
                            disabled={imageUploading}
                        >
                            <Button
                                icon={<UploadOutlined />}
                                title="Upload ảnh từ máy tính"
                                loading={imageUploading}
                            >
                                {imageUploading ? 'Đang tải...' : 'Upload ảnh'}
                            </Button>
                        </Upload>
                        <Button
                            icon={<PictureOutlined />}
                            onClick={addImageFromUrl}
                            title="Thêm ảnh từ URL"
                        >
                            URL
                        </Button>
                    </Button.Group>

                    <Divider type="vertical" />

                    {/* Table */}
                    <Button
                        size="small"
                        icon={<TableOutlined />}
                        onClick={addTable}
                        title="Thêm bảng"
                    />
                    {editor.isActive('table') && (
                        <>
                            <Button
                                size="small"
                                onClick={() => editor.chain().focus().addRowAfter().run()}
                                title="Thêm hàng"
                            >
                                + Hàng
                            </Button>
                            <Button
                                size="small"
                                onClick={() => editor.chain().focus().addColumnAfter().run()}
                                title="Thêm cột"
                            >
                                + Cột
                            </Button>
                            <Button
                                size="small"
                                onClick={() => editor.chain().focus().deleteTable().run()}
                                danger
                                title="Xóa bảng"
                            >
                                Xóa bảng
                            </Button>
                        </>
                    )}

                    <Divider type="vertical" />

                    {/* Code */}
                    <Button
                        size="small"
                        icon={<CodeOutlined />}
                        onClick={() => editor.chain().focus().toggleCode().run()}
                        type={editor.isActive('code') ? 'primary' : 'default'}
                        title="Mã code"
                    />
                    <Button
                        size="small"
                        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                        type={editor.isActive('codeBlock') ? 'primary' : 'default'}
                        title="Khối mã code"
                    >
                        Code Block
                    </Button>

                    <Divider type="vertical" />

                    {/* Clear Formatting */}
                    <Button
                        size="small"
                        icon={<ClearOutlined />}
                        onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
                        title="Xóa định dạng"
                    />
                </Space>
            </div>

            {/* Editor Content */}
            <div className="p-4">
                <EditorContent
                    editor={editor}
                    className="prose prose-lg max-w-none focus:outline-none"
                    style={{ minHeight: height }}
                />
            </div>

            {/* Link Modal */}
            <Modal
                title="Thêm liên kết"
                open={linkModalOpen}
                onOk={insertLink}
                onCancel={() => {
                    setLinkModalOpen(false);
                    setLinkUrl("");
                    setLinkText("");
                }}
                okText="Thêm"
                cancelText="Hủy"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">URL:</label>
                        <Input
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                            placeholder="https://example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Văn bản hiển thị:</label>
                        <Input
                            value={linkText}
                            onChange={(e) => setLinkText(e.target.value)}
                            placeholder="Nhập văn bản hiển thị (tùy chọn)"
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
