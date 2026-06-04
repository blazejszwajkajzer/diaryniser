@AGENTS.md

# Diaryniser — Kontekst Projektu

## Czym jest aplikacja
**Diaryniser** — prywatna polska aplikacja webowa łącząca dziennik osobisty z codziennym organizerem. Unikalny UI: orbitalny interfejs kołowy (centralny hub + 4 obracające się satelity).

## Stack techniczny
- **Next.js 16.2.7** — App Router, `"use client"` komponenty
- **Tailwind CSS v4** — z `@theme inline` blokiem dla tokenów designu
- **shadcn/ui v4** — komponenty: button, separator, toggle
- **TipTap** — edytor dziennika (StarterKit, Placeholder, CharacterCount)
- **Lucide React** — ikony
- **Fonty**: Space Grotesk (700 bold nagłówki) + Inter (300 light podtytuły) via `next/font/google`

## Ważne: Node.js na Windows
Node.js nie jest w PATH — wszystkie komendy PowerShell muszą zaczynać się od:
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
```
Dev server startuje przez `.claude/launch.json` z pełną ścieżką `C:\Program Files\nodejs\node.exe`.

## Struktura plików (faza 1 — ukończona)
```
app/
├── layout.tsx              ← Space Grotesk + Inter fonty, lang="pl"
├── page.tsx                ← "use client", OrbitalHub + NotificationBlocks
├── globals.css             ← @theme inline z tokenami, @keyframes
├── calendar/page.tsx       ← miesięczny kalendarz, localStorage, polskie nazwy
├── journal/page.tsx        ← TipTap edytor, auto-save 30s
├── tasks/page.tsx          ← placeholder "Wkrótce"
├── habits/page.tsx         ← placeholder "Wkrótce"
└── reminders/page.tsx      ← placeholder "Wkrótce"

components/
├── orbital/
│   ├── Hub.tsx             ← 300px koło, hub-pulse animacja, data + dzień
│   ├── Orbit.tsx           ← SVG ring, stroke gold 25% opacity
│   ├── Satellite.tsx       ← 110px koło, ikona 62px strokeWidth=1, counter-rotate
│   └── OrbitalHub.tsx      ← ORBIT_RADIUS=185, SCENE_SIZE=490, scale 0.81/1.01/1.3
└── notifications/
    └── NotificationBlock.tsx ← gradient tło, shadow, Space Grotesk

lib/
└── storage.ts              ← localStorage helpers, klucze: diary_entries, tasks, habits, reminders
```

## Design tokens (globals.css)
```
--color-d-bg: #0a1628
--color-d-surface: #0f2040
--color-d-gold: #c9a84c
--color-d-text-primary: #f0e6d0
--color-d-text-secondary: #8a9bb8
--color-d-border: #1e3a6e
```

## Animacje CSS
- `hub-pulse` — puls huba (scale 1.0→1.03, 3s)
- `orbit-rotate` — obrót satelitów (60s, linear, infinite)
- `orbit-counter-rotate` — kontr-obrót ikon (żeby pozostały pionowe)

## Kluczowe decyzje UI
- Hub: 300px, gradient `radial-gradient(ellipse at 40% 35%, #162d56 0%, #0f2040 60%)`
- Satelity: renderowane PO hubie (wyższy z-stack → nachodza na hub)
- ORBIT_RADIUS=185 → satelity nachodzą na hub o ~20px
- Hub content: `inline-flex column + alignItems:stretch` → CZWARTEK tej samej szerokości co data
- Dzień tygodnia: `text-align:justify; text-align-last:justify` rozciąga do szerokości daty
- Ikony satelitów: 62px, strokeWidth=1 (połowa Lucide default)
- Responsive scale: 0.81 (mobile) / 1.01 (md) / 1.3 (lg)
- Tło strony: `radial-gradient(ellipse 100% 50% at 50% 8%, #1e3f6e 0%, #0d1f3c 38%, #07111f 70%)`

## Aktualny stan projektu
Faza 1 (v0.1 + v0.2 + v0.3) ukończona:
- v0.1 Hub orbitalny z satelitami i powiadomieniami ✓
- v0.2 Kalendarz miesięczny z nawigacją i wskaźnikami wpisów ✓
- v0.3 Edytor TipTap z auto-save do localStorage ✓

## Kolejne fazy (z PRD)
- v1.0 — Moduł zadań (CRUD, priorytety, terminy)
- v1.1 — Nawyki (streak tracking)
- v1.2 — Przypomnienia
- v2.0 — Backend, auth, synchronizacja
