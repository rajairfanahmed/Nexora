"use client"

import * as React from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import LinkExtension from "@tiptap/extension-link"
import ImageExtension from "@tiptap/extension-image"
import { Bold, Italic, Heading1, Heading2, List, ListOrdered, Image as ImageIcon, Link as LinkIcon, Quote } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface RichTextEditorProps {
    value?: string
    onChange?: (content: string) => void
    placeholder?: string
}

const MenuButton = ({ 
    isActive, 
    onClick, 
    icon: Icon 
}: { 
    isActive?: boolean, 
    onClick: () => void, 
    icon: React.ElementType 
}) => (
    <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); onClick(); }}
        className={cn(
            "h-8 w-8 flex items-center justify-center rounded-md transition-all",
            isActive ? "bg-primary text-white" : "text-text-muted hover:bg-white/10 hover:text-white"
        )}
    >
        <Icon className="h-4 w-4" />
    </button>
)

export function RichTextEditor({ value, onChange, placeholder }: RichTextEditorProps) {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            LinkExtension.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary underline cursor-pointer',
                },
            }),
            ImageExtension.configure({
                HTMLAttributes: {
                    class: 'rounded-xl border border-white/10 my-4',
                },
            }),
        ],
        content: value,
        editorProps: {
            attributes: {
                class: 'prose prose-invert max-w-none focus:outline-none min-h-[200px] p-4 text-text-secondary leading-relaxed',
            },
        },
        onUpdate: ({ editor }) => {
            if (onChange) onChange(editor.getHTML())
        },
    })

    if (!editor) return null

    const addImage = () => {
        const url = window.prompt('URL')
        if (url) {
            editor.chain().focus().setImage({ src: url }).run()
        }
    }

    const setLink = () => {
        const previousUrl = editor.getAttributes('link').href
        const url = window.prompt('URL', previousUrl)

        // cancelled
        if (url === null) {
          return
        }

        // empty
        if (url === '') {
          editor.chain().focus().extendMarkRange('link').unsetLink().run()
          return
        }

        // update link
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }

    return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col shadow-xl backdrop-blur-sm">
            {/* Toolbar */}
            <div className="flex items-center gap-1 p-2 bg-white/5 border-b border-white/5 sticky top-0 z-20 backdrop-blur-xl">
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleBold().run()} 
                    isActive={editor.isActive('bold')} 
                    icon={Bold} 
                />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleItalic().run()} 
                    isActive={editor.isActive('italic')} 
                    icon={Italic} 
                />
                <div className="w-[1px] h-5 bg-white/10 mx-2" />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} 
                    isActive={editor.isActive('heading', { level: 1 })} 
                    icon={Heading1} 
                />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} 
                    isActive={editor.isActive('heading', { level: 2 })} 
                    icon={Heading2} 
                />
                <div className="w-[1px] h-5 bg-white/10 mx-2" />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleBulletList().run()} 
                    isActive={editor.isActive('bulletList')} 
                    icon={List} 
                />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleOrderedList().run()} 
                    isActive={editor.isActive('orderedList')} 
                    icon={ListOrdered} 
                />
                <MenuButton 
                    onClick={() => editor.chain().focus().toggleBlockquote().run()} 
                    isActive={editor.isActive('blockquote')} 
                    icon={Quote} 
                />
                <div className="w-[1px] h-5 bg-white/10 mx-2" />
                 <MenuButton 
                    onClick={setLink} 
                    isActive={editor.isActive('link')} 
                    icon={LinkIcon} 
                />
                 <MenuButton 
                    onClick={addImage} 
                    icon={ImageIcon} 
                />
            </div>
            
            <EditorContent editor={editor} className="flex-1 bg-transparent min-h-[300px]" />
            
            {/* Footer */}
            <div className="px-4 py-3 text-xs text-white/30 bg-white/[0.02] border-t border-white/5 flex justify-end font-mono uppercase tracking-wider">
                {editor.storage.characterCount?.characters() ?? 0} characters
            </div>
        </div>
    )
}
