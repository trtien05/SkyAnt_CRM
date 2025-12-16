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

const FONT_SIZES = [
    { label: "Nhỏ", value: "12px" },
    { label: "Bình thường", value: "14px" },
    { label: "Vừa", value: "16px" },
    { label: "Lớn", value: "18px" },
    { label: "Rất lớn", value: "24px" },
    { label: "Cực lớn", value: "32px" },
]

export interface FontSizeDropdownMenuProps {
    portal?: boolean
}

export function FontSizeDropdownMenu({
    portal = false,
}: FontSizeDropdownMenuProps) {
    const { editor } = React.useContext(EditorContext)

    if (!editor) {
        return null
    }

    const currentFontSize = editor.getAttributes("textStyle").fontSize || "14px"
    const currentLabel = FONT_SIZES.find(size => size.value === currentFontSize)?.label || "Cỡ chữ"

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button data-style="ghost" data-state={portal ? "disabled" : "enabled"}>
                    <span style={{ fontSize: "14px" }}>{currentLabel}</span>
                    <ChevronDownIcon className="tiptap-button-icon" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="start"
                sideOffset={8}
                {...(portal ? { container: document.body } : {})}
            >
                {FONT_SIZES.map((size) => (
                    <DropdownMenuItem
                        key={size.value}
                        onClick={() => {
                            editor.commands.setFontSize(size.value)
                        }}
                        data-active={currentFontSize === size.value}
                    >
                        <span style={{ fontSize: size.value }}>{size.label}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
