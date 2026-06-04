export const KEYS = {
  diary: "diary_entries",
  tasks: "tasks",
  habits: "habits",
  reminders: "reminders",
} as const;

export type DiaryEntries = Record<string, string>;

export function getDiaryEntries(): DiaryEntries {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEYS.diary);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveDiaryEntry(dateKey: string, html: string): void {
  const entries = getDiaryEntries();
  entries[dateKey] = html;
  localStorage.setItem(KEYS.diary, JSON.stringify(entries));
}

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
