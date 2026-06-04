"use client";

import { BookOpen, CheckSquare, Bell, Repeat2 } from "lucide-react";
import { Hub } from "./Hub";
import { Orbit } from "./Orbit";
import { Satellite } from "./Satellite";

const ORBIT_RADIUS = 185;
const SCENE_SIZE = 490;

const satellites = [
  { label: "Dziennik", icon: BookOpen, href: "/journal", angle: 0 },
  { label: "Nawyki", icon: Repeat2, href: "/habits", angle: 90 },
  { label: "Zadania", icon: CheckSquare, href: "/tasks", angle: 180 },
  { label: "Przypomnienia", icon: Bell, href: "/reminders", angle: 270 },
];

export function OrbitalHub() {
  return (
    <div
      className="relative flex-shrink-0 origin-center scale-[0.81] md:scale-[1.01] lg:scale-[1.3]"
      style={{ width: SCENE_SIZE, height: SCENE_SIZE }}
    >
      {/* Orbit ring */}
      <Orbit radius={ORBIT_RADIUS} sceneSize={SCENE_SIZE} />

      {/* Hub — renderowany PIERWSZY = niżej w stosie (pod satelitami) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Hub />
      </div>

      {/* Satelity — renderowane DRUGIE = na wierzchu huba */}
      <div
        className="absolute inset-0"
        style={{ animation: "orbit-rotate 60s linear infinite" }}
      >
        {satellites.map((sat) => {
          const rad = (sat.angle * Math.PI) / 180;
          const x = Math.sin(rad) * ORBIT_RADIUS;
          const y = -Math.cos(rad) * ORBIT_RADIUS;
          return (
            <div
              key={sat.label}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <Satellite icon={sat.icon} label={sat.label} href={sat.href} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
