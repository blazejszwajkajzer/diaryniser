"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, type LucideIcon } from "lucide-react";

interface ComingSoonProps {
  title: string;
  icon: LucideIcon;
}

export function ComingSoon({ title, icon: Icon }: ComingSoonProps) {
  const router = useRouter();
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
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <Icon className="w-12 h-12 text-d-gold opacity-60" />
        <h1
          className="text-d-text-primary text-2xl"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {title}
        </h1>
        <p className="text-d-text-secondary text-sm">WkrĂłtceâ€¦</p>
      </div>
    </div>
  );
}

