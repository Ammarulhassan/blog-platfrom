"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

interface EditorProps {
  content: string;
  onChange: (val: string) => void;
}

export default function Editor({ content, onChange }: EditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  return (
    <div className="border rounded-lg p-3 min-h-[300px]">
      <div className="flex gap-2 mb-2 border-b pb-2">
        <button type="button" onClick={() => editor?.chain().focus().toggleBold().run()} className="font-bold px-2">B</button>
        <button type="button" onClick={() => editor?.chain().focus().toggleItalic().run()} className="italic px-2">I</button>
        <button type="button" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className="px-2">H2</button>
        <button type="button" onClick={() => editor?.chain().focus().toggleBulletList().run()} className="px-2">• List</button>
      </div>
      <EditorContent editor={editor} className="prose max-w-none" />
    </div>
  );
}
