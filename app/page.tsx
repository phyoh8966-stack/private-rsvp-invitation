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
        <div className="pointer-events-none flex max-w-full items-center gap-2.5 rounded-full border border-white/60 bg-white/95 py-1.5 pl-3.5 pr-1.5 shadow-lg backdrop-blur-md sm:gap-4 sm:pl-5">
          <span className="min-w-0 truncate text-[10px] font-medium tracking-wide text-stone-700 sm:text-xs">
            ✨ Surprise Handmade — နမူနာဖိတ်စာ
          </span>
          <a
            href="viber://chat?number=%2B959757971181"
            aria-label="Order this invitation on Viber"
            className="pointer-events-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#7360F2] px-3.5 py-2 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#5e4ce6] sm:text-xs"
          >
            <svg
              viewBox="0 0 512 512"
              fill="currentColor"
              className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
              aria-hidden="true"
            >
              <path d="M444 49.9C431.3 38.2 379.9.9 265.3.4c0 0-135.1-8.1-200.9 52.3C27.8 89.3 14.9 143 13.5 209.5c-1.4 66.5-3.1 191.1 117 224.9h.1l-.1 51.6s-.8 20.9 13 25.1c16.6 5.2 26.4-10.7 42.3-27.8 8.7-9.4 20.7-23.2 29.8-33.7 82.2 6.9 145.3-8.9 152.5-11.2 16.6-5.4 110.5-17.4 125.7-142 15.8-128.6-7.6-209.8-49.8-246.5zM457.9 287c-12.9 104-89 110.6-103 115.1-6 1.9-61.7 15.7-131.2 11.2 0 0-52 62.7-68.2 79-5.3 5.3-11.1 4.8-11-5.7 0-6.9.4-85.7.4-85.7-.1 0-.1 0 0 0-101.8-28.2-95.8-134.3-94.7-189.8 1.1-55.5 11.6-101 42.6-131.6 55.7-50.5 170.4-43 170.4-43 96.9.4 143.3 29.6 154.1 39.4 35.7 30.6 53.9 103.8 40.6 211.1zm-139-80.8c.4 8.6-12.5 9.2-12.9.6-1.1-22-11.4-32.7-32.6-33.9-8.6-.5-7.8-13.4.7-12.9 27.9 1.5 43.4 17.5 44.8 46.2zm20.3 11.3c1-42.4-25.5-75.6-75.8-79.3-8.5-.6-7.6-13.5.9-12.9 58 4.2 88.9 44.1 87.8 92.5-.1 8.6-13.1 8.2-12.9-.3zm47 13.4c.1 8.6-12.9 8.7-12.9.1-.6-81.5-54.9-125.9-120.8-126.4-8.5-.1-8.5-12.9 0-12.9 73.7.5 133 51.4 133.7 139.2zM374.9 329v.2c-10.8 19-31 40-51.8 33.3l-.2-.3c-21.1-5.9-70.8-31.5-102.2-56.5-16.2-12.8-31-27.9-42.4-42.4-10.3-12.9-20.7-28.2-30.8-46.6-21.3-38.5-26-55-26-55-6.7-20.8 14.2-41 33.3-51.8h.2c9.2-4.8 18-3.2 23.9 3.9 0 0 12.4 14.8 17.7 22.1 5 6.8 11.7 17.9 15.2 23.8 6.1 10.9 2.3 22-3.7 26.6l-12 9.6c-6.1 4.9-5.3 14-5.3 14s17.8 67.3 84.3 84.3c0 0 9.1.8 14-5.3l9.6-12c4.6-6 15.7-9.8 26.6-3.7 14.7 8.3 33.4 21.2 45.8 32.9 7 5.7 8.6 14.4 3.8 23.6z" />
            </svg>
            <span>မှာယူရန်</span>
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
                Design By <span className="font-semibold text-stone-800 not-italic">Surprise Handmade</span>
              </p>

              {/* Design By Surprise Handmade အောက်ရှိ ဖုန်းနံပါတ် */}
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