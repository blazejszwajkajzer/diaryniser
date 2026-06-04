"use client";

import { useRouter } from "next/navigation";

interface NotificationBlockProps {
  title: string;
  message: string;
  time: string;
  href: string;
}

export function NotificationBlock({
  title,
  message,
  time,
  href,
}: NotificationBlockProps) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(href)}
      className="w-full text-left group focus:outline-none"
    >
      <div
        className="px-4 py-3 rounded-xl border border-d-border transition-all duration-150 group-hover:border-d-gold/40"
        style={{
          background: "linear-gradient(135deg, #162a50 0%, #0f2040 60%, #0c1a35 100%)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <span
            className="text-xs font-semibold text-d-text-primary uppercase tracking-wide"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {title}
          </span>
          <span
            className="text-xs text-d-text-secondary flex-shrink-0"
            style={{ fontFamily: "var(--font-outfit)", fontWeight: 300 }}
          >
            {time}
          </span>
        </div>
        <p
          className="text-sm text-d-text-secondary leading-snug"
          style={{ fontFamily: "var(--font-outfit)", fontWeight: 300 }}
        >
          {message}
        </p>
      </div>
    </button>
  );
}
