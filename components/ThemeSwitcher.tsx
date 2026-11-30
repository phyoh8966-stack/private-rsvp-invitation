"use client";

import { useState } from "react";
import { Check, ChevronUp, Palette } from "lucide-react";

const palettes = [
  { id: "royal-gold", name: "Royal Gold", swatch: "#c5a059" },
  { id: "blush-floral", name: "Blush Floral", swatch: "#b86677" },
  { id: "emerald-classic", name: "Emerald Classic", swatch: "#496a50" },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];

export default function ThemeSwitcher({
  selectedPalette,
  onSelect,
}: {
  selectedPalette: PaletteId;
  onSelect: (palette: PaletteId) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = palettes.find((palette) => palette.id === selectedPalette)!;

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-[70]">
      {isOpen && (
        <div
          aria-label="Choose a color palette"
          className="pointer-events-none absolute bottom-full left-0 mb-2 w-52 overflow-hidden rounded-2xl border border-stone-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-md"
        >
          {palettes.map((palette) => (
            <button
              key={palette.id}
              type="button"
              onClick={() => {
                onSelect(palette.id);
                setIsOpen(false);
              }}
              aria-pressed={selectedPalette === palette.id}
              className="pointer-events-auto flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs text-stone-700 transition hover:bg-stone-100"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full ring-2 ring-white shadow"
                style={{ backgroundColor: palette.swatch }}
              />
              <span className="flex-1">{palette.name}</span>
              {selectedPalette === palette.id && <Check size={14} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={`Theme Switcher: ${selected.name}`}
        onClick={() => setIsOpen((open) => !open)}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/90 px-4 py-2.5 text-xs font-medium text-stone-700 shadow-lg backdrop-blur-md transition hover:bg-white"
      >
        <Palette size={15} aria-hidden="true" />
        <span>Theme: {selected.name}</span>
        <ChevronUp
          size={14}
          aria-hidden="true"
          className={`transition-transform ${isOpen ? "" : "rotate-180"}`}
        />
      </button>
    </div>
  );
}
