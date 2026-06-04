"use client";

import { OrbitalHub } from "@/components/orbital/OrbitalHub";
import { NotificationBlock } from "@/components/notifications/NotificationBlock";

const notifications = [
  {
    title: "Dziennik",
    message: "Dzisiaj jeszcze nie napisałeś wpisu. Kliknij, by zacząć.",
    time: "Teraz",
    href: "/journal",
  },
  {
    title: "Zadania",
    message: "3 zadania na dziś, 1 przeterminowane.",
    time: "Dziś",
    href: "/tasks",
  },
  {
    title: "Nawyki",
    message: "Uzupełnij nawyki za wczoraj.",
    time: "Wczoraj",
    href: "/habits",
  },
  {
    title: "Przypomnienia",
    message: "Jutro: Spotkanie z dentystą 10:00.",
    time: "Jutro",
    href: "/reminders",
  },
];

export default function Home() {
  return (
    <main
      className="flex-1 flex flex-col items-center px-4 pb-16 relative"
      style={{
        background: `
          radial-gradient(ellipse 100% 50% at 50% 8%, #1e3f6e 0%, #0d1f3c 38%, #07111f 70%),
          linear-gradient(to bottom, #07111f 0%, #050e1a 100%)
        `,
      }}
    >
      {/* Header — BetterChill, wyśrodkowany, lekko szerszy niż hub */}
      <div className="relative z-10 w-full pt-8 pb-0 text-center">
        <h1
          className="text-d-text-primary inline-block"
          style={{
            fontFamily: "BetterChill, serif",
            fontSize: "clamp(3.8rem, 9vw, 8rem)",
            fontWeight: "normal",
            lineHeight: 1,
          }}
        >
          Diaryniser
        </h1>
      </div>

      {/* Orbital Hub — z-20 żeby satelity nachodziły na tytuł */}
      <div className="relative z-20 flex items-center justify-center mt-[-28px] md:mt-[-36px] lg:mt-[-48px] h-[380px] md:h-[470px] lg:h-[600px]">
        <OrbitalHub />
      </div>

      {/* Notification blocks */}
      <div className="w-full max-w-2xl flex flex-col gap-3 mt-4">
        {notifications.map((n) => (
          <NotificationBlock key={n.href} {...n} />
        ))}
      </div>
    </main>
  );
}
