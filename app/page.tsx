"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import ThemeSwitcher, { type PaletteId } from "@/components/ThemeSwitcher";
import { Phone } from "lucide-react";

export default function WeddingPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [palette, setPalette] = useState<PaletteId>("royal-gold");

  const handleOpenInvitation = () => {
    setIsOpen(true);

    const audio = (document.getElementById("bg-audio") || document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main
      data-theme={palette}
      className="min-h-screen bg-[var(--theme-page)] text-[var(--theme-ink)] selection:bg-amber-100"
    >
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[70] flex justify-center px-3">
        <div className="pointer-events-none flex max-w-full items-center gap-3 rounded-full border border-white/60 bg-white/90 py-2 pl-4 pr-2 shadow-lg backdrop-blur-md sm:gap-5 sm:pl-5">
          <span className="min-w-0 truncate text-[10px] font-medium tracking-wide text-stone-700 sm:text-xs">
            ✨ Live Demo Preview - Suprise Handmade
          </span>
          <a
            href="viber://chat?number=%2B959757971181"
            aria-label="Order this invitation on Viber"
            className="pointer-events-auto shrink-0 rounded-full bg-[var(--theme-accent)] px-4 py-2 text-[10px] font-semibold text-white transition hover:bg-[var(--theme-accent-strong)] sm:text-xs"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <Hero onOpenInvitation={handleOpenInvitation} isOpen={isOpen} />

      {/* Music Player */}
      <MusicPlayer />

      {/* အောက်ဘက် အစိတ်အပိုင်းများ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="main-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* မင်္ဂလာဖိတ်ကြားလွှာကတ် (မိဘများ၊ မောင်နှံအမည်များ) */}
            <InvitationCard />

            {/* မင်္ဂလာတည်နေရာ */}
            <Venue />

            {/* မင်္ဂလာလက်ဖွဲ့ (Location အောက်) */}
            <WeddingGift />

            {/* ဓာတ်ပုံများ */}
            <Gallery />

            <RSVP />

            {/* မေတ္တာဖြင့် အထူးကျေးဇူးတင်လွှာ */}
            <LoveNote />

            {/* အောက်ဆုံး Footer - Design By Suprise Handmade & Phone */}
            <footer className="border-t border-stone-200/60 bg-[var(--theme-soft)] py-12 text-center">
              <p className="font-serif italic text-sm tracking-widest text-stone-500">
                Design By <span className="font-semibold text-stone-800 not-italic">Suprise Handmade</span>
              </p>

              {/* Design By Suprise Handmade အောက်ရှိ ဖုန်းနံပါတ် */}
              <div className="mt-2.5">
                <a
                  href="tel:09970360380"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-amber-800 transition-colors duration-200"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-700/80" />
                  <span>09-970360380</span>
                </a>
              </div>

              <div className="mx-auto mt-4 h-0.5 w-6 rounded-full bg-[var(--theme-accent)] opacity-30" />
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
      <ThemeSwitcher selectedPalette={palette} onSelect={setPalette} />
    </main>
  );
}