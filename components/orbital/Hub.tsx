"use client";

import { useRouter } from "next/navigation";

const DAYS_PL = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"];

function formatDate(date: Date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

export function Hub() {
  const router = useRouter();
  const now = new Date();
  const dayName = DAYS_PL[now.getDay()].toUpperCase();
  const dateStr = formatDate(now);

  return (
    <button
      onClick={() => router.push("/calendar")}
      className="group relative flex items-center justify-center rounded-full cursor-pointer focus:outline-none"
      style={{ width: 300, height: 300 }}
      aria-label="Otwórz kalendarz"
    >
      {/* Hover ring */}
      <div className="absolute inset-0 rounded-full border-2 border-d-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {/* Background circle */}
      <div
        className="absolute inset-0 rounded-full border border-d-border"
        style={{
          animation: "hub-pulse 3s ease-in-out infinite",
          background: "radial-gradient(ellipse at 40% 35%, #162d56 0%, #0f2040 60%)",
        }}
      />
      {/* Content — inline-flex column so container width = date's natural width */}
      <div
        className="relative select-none flex flex-col gap-1.5"
        style={{ display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}
      >
        {/* Day name — justify stretches to same width as date below */}
        <span
          style={{
            fontFamily: "var(--font-space-grotesk)",
            fontSize: "1.8rem",
            fontWeight: 500,
            color: "var(--color-d-text-secondary)",
            display: "block",
            textAlign: "justify",
            textAlignLast: "justify",
          }}
        >
          {dayName}
        </span>
        {/* Date — sizes the container */}
        <span
          style={{
            fontFamily: "var(--font-space-grotesk)",
            fontSize: "1.9rem",
            fontWeight: 700,
            color: "var(--color-d-text-primary)",
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 1,
          }}
        >
          {dateStr}
        </span>
      </div>
    </button>
  );
}
