# PRD — Diaryniser

**Wersja:** 0.2 (draft)
**Data:** 2026-06-03
**Status:** W trakcie

---

## 1. Wizja produktu

Diaryniser to prywatna aplikacja webowa łącząca funkcje dziennika osobistego z organizerem codzienności. Jej wyróżnikiem jest interfejs oparty na orbitalnym kole — zamiast tradycyjnych zakładek użytkownik wchodzi w interakcję z kolistym menu, gdzie każda funkcjonalność to osobny satelita krążący wokół centralnego huba.

Filozofia: **jedno spojrzenie → pełny obraz dnia**.

---

## 2. Cel produktu

| Cel | Miernik sukcesu |
|-----|----------------|
| Użytkownik widzi aktualny stan wszystkich modułów na jednym ekranie | Wszystkie powiadomienia widoczne bez scrollowania (desktop) |
| Intuicyjna nawigacja bez onboardingu | Pierwsze kliknięcie w dowolny moduł w < 5 sekund |
| Spójna estetyka motywująca do codziennego używania | Subiektywna ocena designu ≥ 4/5 |

---

## 3. Użytkownicy docelowi

- Osoba prywatna, 20–40 lat
- Prowadzi dziennik lub chce zacząć
- Używa narzędzi do zarządzania zadaniami (Notion, Todoist) ale szuka czegoś bardziej osobistego
- Ceni estetykę i spójny design
- Używa głównie komputera, ale sprawdza aplikację też na telefonie

---

## 4. Zakres wersji MVP (v1.0)

### 4.1 Strona główna — Hub orbitalny

**Centralny okrąg (Hub)**
- Wyświetla aktualną datę (dzień tygodnia + DD.MM.YYYY)
- Kliknięcie → przejście do widoku Kalendarza
- Styl: duży, wyraźny, z subtelną animacją pulsu

**Orbitujące kółka (Satelity)**
Cztery kółka rozmieszczone równomiernie na orbicie wokół huba:

| Satelita | Ikona | Docelowy widok |
|----------|-------|----------------|
| Dziennik | Pióro / książka | Edytor wpisu |
| Zadania | Checkbox | Lista TODO |
| Nawyki | Pierścień / koło | Tracker nawyków |
| Przypomnienia | Dzwonek | Lista przypomnień |

- Każde kółko pokazuje tylko ikonę + etykietę tekstową pod spodem
- Hover: delikatne powiększenie + podświetlenie złotą obwódką
- Kliknięcie → nawigacja do widoku modułu (w MVP: placeholder)

**Orbita**
- Widoczny okrąg orbit (cienka linia) między hubem a satelitami
- Opcjonalna animacja: satelity powoli obracają się wokół centrum (bardzo wolno, ~ 60s/obrót)

---

### 4.2 Sekcja powiadomień (poniżej huba)

Pionowy stos bloków na pełną szerokość kontenera, każdy blok odpowiada jednemu modułowi.

**Struktura bloku powiadomienia:**
```
┌─────────────────────────────────────────────┐
│ [IKONA MODUŁU]  NAZWA MODUŁU       [CZAS]   │
│ Treść powiadomienia / skrót informacji      │
└─────────────────────────────────────────────┘
```

- Bloki mają lekkie tło (ciemniejszy odcień od tła strony)
- Lewy border w kolorze akcentu złota
- Kliknięcie w blok → przejście do odpowiedniego modułu

**Przykładowe powiadomienia (placeholder MVP):**
- Dziennik: „Dzisiaj jeszcze nie napisałeś wpisu. Kliknij, by zacząć."
- Zadania: „3 zadania na dziś, 1 przeterminowane."
- Nawyki: „Uzupełnij nawyki za wczoraj."
- Przypomnienia: „Jutro: Spotkanie z dentystą 10:00."

---

### 4.3 Widok Dziennika — Edytor wpisów (TipTap)

Edytor oparty na bibliotece **TipTap** (wrapper nad ProseMirror).

**Funkcje edytora w MVP:**
- Formatowanie: **bold**, *italic*, ~~strikethrough~~, nagłówki H1–H3
- Listy: punktowane i numerowane
- Cytaty (`blockquote`)
- Placeholder: „Jak minął Twój dzień…"
- Licznik znaków (TipTap `CharacterCount`)
- Auto-zapis do localStorage co 30 sekund

**Rozszerzenia TipTap do zainstalowania:**
```
@tiptap/starter-kit
@tiptap/extension-placeholder
@tiptap/extension-character-count
```

**Poza zakresem v0.3 edytora:** obrazki, tabele, współpraca (Collaboration), eksport.

**Pasek narzędzi edytora:**
- Zbudowany z komponentów **shadcn/ui** (`Button`, `Separator`, `Toggle`)
- Styl zgodny z design systemem — ciemne tło, złote akcenty na aktywnych przyciskach
- Pozycja: nad obszarem edycji (sticky)

---

### 4.4 Widok Kalendarza (po kliknięciu w hub)

- Klasyczny widok miesięczny
- Dni z wpisami w dzienniku oznaczone złotą kropką
- Dni z zadaniami oznaczone ikoną checkboxa
- Kliknięcie w dzień → widok dnia (v1.1)
- Nawigacja: strzałki miesięczne

---

## 5. Poza zakresem MVP

Następujące funkcje są planowane, ale **nie wchodzą do v1.0**:

- Synchronizacja z chmurą / konto użytkownika
- Udostępnianie wpisów
- Eksport do PDF
- Powiadomienia push / email
- Ciemny/jasny motyw (tylko ciemny w MVP)
- Wyszukiwarka
- Widok tygodniowy kalendarza
- Statystyki i raporty nawyków

---

## 6. Design System

### 6.1 Kolory

| Token | Wartość | Zastosowanie |
|-------|---------|-------------|
| `--color-bg` | `#0a1628` | Tło strony |
| `--color-surface` | `#0f2040` | Tło kart i komponentów |
| `--color-surface-raised` | `#142a52` | Hover, aktywne elementy |
| `--color-accent-gold` | `#c9a84c` | Akcenty, obwódki, ikony aktywne |
| `--color-accent-gold-light` | `#e8c97a` | Hover na złocie |
| `--color-text-primary` | `#f0e6d0` | Nagłówki, data |
| `--color-text-secondary` | `#8a9bb8` | Etykiety, opisy |
| `--color-border` | `#1e3a6e` | Obramowania subtelne |
| `--color-orbit` | `rgba(201,168,76,0.25)` | Linia orbity |

### 6.2 Typografia

| Rola | Font | Wielkość |
|------|------|---------|
| Data w hubie | Serif (Playfair Display) | 2.5rem / 1.8rem mobile |
| Dzień tygodnia | Sans-serif (Inter) | 0.9rem, uppercase, letter-spacing |
| Etykiety satelitów | Inter | 0.75rem |
| Nagłówki bloków | Inter SemiBold | 0.85rem |
| Treść bloków | Inter Regular | 0.85rem |

### 6.3 Wymiary i geometria

| Element | Desktop | Mobile |
|---------|---------|--------|
| Hub (centralny okrąg) | 160px ⌀ | 120px ⌀ |
| Orbita (promień) | 240px | 180px |
| Satelity | 64px ⌀ | 52px ⌀ |
| Grubość linii orbity | 1px | 1px |

### 6.4 Referencje wizualne

- **Układ/layout:** `ref/ref.jpg` — radialne menu z centralnym okręgiem i satelitami
- **Design/kolorystyka:** `ref/design.webp` — granatowe tło, złote akcenty, elegancki styl
- **UI komponenty:** `ref/color_palette.jpg` — ciemny theme, neonowe/złote akcenty na komponentach

---

## 7. Architektura techniczna

### Stack

| Warstwa | Technologia |
|---------|------------|
| Framework | **Next.js 14+ (App Router)** + React + TypeScript |
| Styling | **Tailwind CSS** + CSS Custom Properties (design tokeny) |
| Komponenty UI | **shadcn/ui** — headless komponenty zbudowane na Radix UI |
| Edytor tekstu | **TipTap** (moduł Dziennik) |
| Routing | Next.js App Router (wbudowany) |
| State | React Context + useReducer (local, bez backendu w MVP) |
| Persystencja | localStorage |
| Animacje | Tailwind `animate-*` + CSS `@keyframes` dla efektów orbitalnych |
| Fonty | `next/font` (Playfair Display, Inter) |

> **Uwaga dot. shadcn/ui:** shadcn nie jest klasyczną biblioteką — komponenty są kopiowane do repozytorium (`components/ui/`), co pozwala na pełną customizację pod design system Diarynisera (granat + złoto).

> **Uwaga dot. TipTap:** używany wyłącznie w widoku Dziennika. Konfiguracja: rozszerzenia `StarterKit`, `Placeholder`, `CharacterCount`. Ciemny motyw edytora zsynchronizowany z design systemem aplikacji.

### Struktura katalogów

```
app/
├── page.tsx                   # Strona główna (hub orbitalny)
├── calendar/
│   └── page.tsx               # Widok kalendarza
├── journal/
│   └── page.tsx               # Moduł dziennika (TipTap)
├── tasks/
│   └── page.tsx               # Moduł zadań
├── habits/
│   └── page.tsx               # Moduł nawyków
├── reminders/
│   └── page.tsx               # Moduł przypomnień
└── layout.tsx                 # Root layout (fonty, providers)

components/
├── orbital/
│   ├── Hub.tsx                # Centralny okrąg z datą
│   ├── Orbit.tsx              # SVG orbita
│   ├── Satellite.tsx          # Pojedynczy satelita
│   └── OrbitalHub.tsx         # Kompozycja całości
├── notifications/
│   └── NotificationBlock.tsx  # Bloczek powiadomienia
├── ui/                        # Komponenty shadcn/ui (auto-generowane)
│   ├── button.tsx
│   ├── card.tsx
│   └── ...
└── layout/
    └── PageWrapper.tsx        # Wrapper strony

lib/
└── utils.ts                   # cn() i inne utility

styles/
└── globals.css                # Tailwind directives + CSS tokeny kolorów
```

---

## 8. Zachowanie i interakcje

### Hub (centralny okrąg)

| Zdarzenie | Zachowanie |
|-----------|-----------|
| Idle | Subtelna animacja pulsu (scale 1.0 → 1.03, co 3s) |
| Hover | Złota obwódka rozbłyska, kursor pointer |
| Click | Przejście do widoku kalendarza (fade transition) |

### Satelity

| Zdarzenie | Zachowanie |
|-----------|-----------|
| Idle | Powoli obracają się wokół huba (opcjonalne) |
| Hover | Powiększenie do 1.15x, złota obwódka |
| Click | Przejście do widoku modułu |

### Bloki powiadomień

| Zdarzenie | Zachowanie |
|-----------|-----------|
| Hover | Tło jaśniejsze o 1 odcień, lewy border pełny (solid) |
| Click | Nawigacja do modułu |

---

## 9. Responsywność

| Breakpoint | Zmiany |
|------------|--------|
| ≥ 1024px (desktop) | Hub wyśrodkowany, pełny rozmiar |
| 768–1023px (tablet) | Hub 80% rozmiaru |
| < 768px (mobile) | Hub 70% rozmiaru, etykiety satelitów ukryte (tylko ikona), bloki powiadomień uproszczone |

---

## 10. Otwarte pytania (do doprecyzowania)

1. **Animacja orbit** — czy satelity mają się obracać w trybie idle, czy stać nieruchomo?
2. **Kolejność satelitów** — który moduł na której pozycji (góra/dół/lewo/prawo)?
3. **Ikony** — gotowa biblioteka (Lucide, Phosphor) czy własne SVG?
4. **Routing** — SPA z hash-routingiem czy history API? (czy jest serwer?)
5. **Dane demo** — czy bloki powiadomień mają pokazywać statyczne teksty czy generować z lokalnych danych?
6. **Nazwa modułów** — finalne polskie czy angielskie nazwy na etykietach satelitów?

---

## 11. Harmonogram (orientacyjny)

| Etap | Zakres | Status |
|------|--------|--------|
| v0.1 | Strona główna: hub + orbita + satelity (puste) + 1 blok powiadomienia | Planowany |
| v0.2 | Widok kalendarza (miesięczny) | - |
| v0.3 | Moduł Dziennik (tworzenie wpisów) | - |
| v0.4 | Moduł Zadania | - |
| v0.5 | Moduł Nawyki | - |
| v0.6 | Moduł Przypomnienia | - |
| v1.0 | Integracja, persystencja localStorage, polish | - |
