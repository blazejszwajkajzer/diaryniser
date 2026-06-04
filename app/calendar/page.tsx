"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { getDiaryEntries } from "@/lib/storage";

const MONTHS_PL = [
  "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
  "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień",
];
const DAYS_HEADER = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

function toKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function CalendarPage() {
  const router = useRouter();
  const today = new Date();
  const [current, setCurrent] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [diaryDays, setDiaryDays] = useState<Set<string>>(new Set());

  useEffect(() => {
    const entries = getDiaryEntries();
    setDiaryDays(new Set(Object.keys(entries).filter((k) => entries[k]?.trim())));
  }, []);

  const { year, month } = current;
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrent((c) => {
      if (c.month === 0) return { year: c.year - 1, month: 11 };
      return { ...c, month: c.month - 1 };
    });
  };
  const nextMonth = () => {
    setCurrent((c) => {
      if (c.month === 11) return { year: c.year + 1, month: 0 };
      return { ...c, month: c.month + 1 };
    });
  };

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="min-h-screen bg-d-bg flex flex-col">
      <div className="flex items-center gap-3 px-4 pt-6 pb-4 max-w-2xl mx-auto w-full">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-d-text-secondary hover:text-d-gold transition-colors duration-150 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Hub
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-4 pb-12">
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={prevMonth}
              className="p-2 rounded-full text-d-text-secondary hover:text-d-gold hover:bg-d-surface transition-colors duration-150"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2
              className="text-d-text-primary text-xl font-semibold"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {MONTHS_PL[month]} {year}
            </h2>
            <button
              onClick={nextMonth}
              className="p-2 rounded-full text-d-text-secondary hover:text-d-gold hover:bg-d-surface transition-colors duration-150"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {DAYS_HEADER.map((d) => (
              <div key={d} className="text-center text-xs text-d-text-secondary py-1 uppercase tracking-wide">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              if (day === null) return <div key={`empty-${i}`} />;
              const key = toKey(year, month, day);
              const isToday =
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();
              const hasDiary = diaryDays.has(key);

              return (
                <div
                  key={key}
                  className={`relative flex flex-col items-center justify-center aspect-square rounded-lg text-sm transition-colors duration-150 ${
                    isToday
                      ? "border border-d-gold text-d-gold font-semibold"
                      : "text-d-text-primary hover:bg-d-surface"
                  }`}
                >
                  {day}
                  {hasDiary && (
                    <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-d-gold" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 mt-6 text-xs text-d-text-secondary">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-d-gold inline-block" />
              Wpis w dzienniku
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
