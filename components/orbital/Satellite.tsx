"use client";

import { useRouter } from "next/navigation";
import { type LucideIcon } from "lucide-react";

interface SatelliteProps {
  icon: LucideIcon;
  label: string;
  href: string;
}

export function Satellite({ icon: Icon, label, href }: SatelliteProps) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(href)}
      className="group focus:outline-none cursor-pointer"
      aria-label={label}
    >
      <div
        style={{ animation: "orbit-counter-rotate 60s linear infinite" }}
        className="flex flex-col items-center gap-2"
      >
        <div
          className="rounded-full bg-d-surface border-2 border-d-border flex items-center justify-center transition-all duration-200 group-hover:scale-[1.12] group-hover:border-d-gold"
          style={{ width: 110, height: 110 }}
        >
          <Icon
            style={{ width: 62, height: 62 }}
            className="text-d-text-secondary group-hover:text-d-gold transition-colors duration-200"
            strokeWidth={0.7}
          />
        </div>
        <span
          className="text-d-text-secondary group-hover:text-d-gold transition-colors duration-200 hidden sm:block text-xs tracking-wide"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {label.toUpperCase()}
        </span>
      </div>
    </button>
  );
}
