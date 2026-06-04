"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import {
  Bold, Italic, Strikethrough, List, ListOrdered, Quote, ArrowLeft,
  Heading1, Heading2, Heading3,
} from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { Separator } from "@/components/ui/separator";
import { getDiaryEntries, saveDiaryEntry, getTodayKey } from "@/lib/storage";

function formatTime(date: Date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export default function JournalPage() {
  const router = useRouter();
  const todayKey = getTodayKey();
  const [saveStatus, setSaveStatus] = useState<string>("");
  const [isMounted, setIsMounted] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Jak minął Twój dzień…" }),
      CharacterCount,
    ],
    content: "",
    editorProps: {
      attributes: {
        class: "focus:outline-none min-h-[400px] leading-relaxed",
      },
    },
  });

  useEffect(() => {
    setIsMounted(true);
    if (!editor) return;
    const entries = getDiaryEntries();
    const saved = entries[todayKey];
    if (saved) {
      editor.commands.setContent(saved);
    }
  }, [editor, todayKey]);

  const save = useCallback(() => {
    if (!editor) return;
    const html = editor.getHTML();
    saveDiaryEntry(todayKey, html);
    setSaveStatus(`Zapisano o ${formatTime(new Date())}`);
  }, [editor, todayKey]);

  useEffect(() => {
    const interval = setInterval(save, 30_000);
    return () => clearInterval(interval);
  }, [save]);

  if (!isMounted) return null;

  const charCount = editor?.storage.characterCount?.characters() ?? 0;

  return (
    <div className="min-h-screen bg-d-bg flex flex-col">
      <div className="flex items-center gap-3 px-4 pt-6 pb-3 max-w-3xl mx-auto w-full">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-d-text-secondary hover:text-d-gold transition-colors duration-150 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Hub
        </button>
        <div className="flex-1" />
        <h1
          className="text-d-text-primary text-base font-semibold"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Dziennik — {new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })}
        </h1>
      </div>

      <div className="sticky top-0 z-10 bg-d-surface border-b border-d-border px-4 py-2">
        <div className="max-w-3xl mx-auto flex items-center gap-1 flex-wrap">
          <Toggle
            size="sm"
            pressed={editor?.isActive("bold") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleBold().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Pogrubienie"
          >
            <Bold className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("italic") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleItalic().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Kursywa"
          >
            <Italic className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("strike") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleStrike().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Przekreślenie"
          >
            <Strikethrough className="w-4 h-4" />
          </Toggle>

          <Separator orientation="vertical" className="h-5 bg-d-border mx-1" />

          <Toggle
            size="sm"
            pressed={editor?.isActive("heading", { level: 1 }) ?? false}
            onPressedChange={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Nagłówek 1"
          >
            <Heading1 className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("heading", { level: 2 }) ?? false}
            onPressedChange={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Nagłówek 2"
          >
            <Heading2 className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("heading", { level: 3 }) ?? false}
            onPressedChange={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Nagłówek 3"
          >
            <Heading3 className="w-4 h-4" />
          </Toggle>

          <Separator orientation="vertical" className="h-5 bg-d-border mx-1" />

          <Toggle
            size="sm"
            pressed={editor?.isActive("bulletList") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleBulletList().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Lista punktowana"
          >
            <List className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("orderedList") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleOrderedList().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Lista numerowana"
          >
            <ListOrdered className="w-4 h-4" />
          </Toggle>
          <Toggle
            size="sm"
            pressed={editor?.isActive("blockquote") ?? false}
            onPressedChange={() => editor?.chain().focus().toggleBlockquote().run()}
            className="data-[state=on]:bg-d-gold data-[state=on]:text-d-bg text-d-text-secondary hover:text-d-gold"
            aria-label="Cytat"
          >
            <Quote className="w-4 h-4" />
          </Toggle>

          <div className="flex-1" />
          <button
            onClick={save}
            className="text-xs px-3 py-1 rounded bg-d-surface-raised text-d-gold border border-d-gold hover:bg-d-gold hover:text-d-bg transition-colors duration-150"
          >
            Zapisz
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-6">
        <div className="tiptap-editor">
          <EditorContent editor={editor} />
        </div>
      </div>

      <div className="border-t border-d-border px-4 py-2">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-xs text-d-text-secondary">
          <span>{charCount} znaków</span>
          <span>{saveStatus}</span>
        </div>
      </div>
    </div>
  );
}
