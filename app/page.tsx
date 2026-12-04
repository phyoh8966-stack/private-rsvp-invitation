"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";

export default function WeddingPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const startBackgroundMusic = () => {
    const audio = (document.getElementById("bg-audio") ||
      document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  const finishIntro = () => {
    setShowIntro(false);
    setIsOpen(true);
  };

  // Full Screen ဗီဒီယိုကို နှိပ်လိုက်တာနဲ့ ဗီဒီယို စဖွင့်မယ် + စာသားတွေ ဗီဒီယိုပေါ် ပေါ်လာမယ်
  const handleStartEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    startBackgroundMusic();

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        finishIntro();
      });
    } else {
      finishIntro();
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    startBackgroundMusic();

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main
      data-theme="royal-gold"
      className="min-h-screen bg-[var(--theme-page)] text-[var(--theme-ink)] selection:bg-amber-100"
    >
      {/* MusicPlayer ကို နောက်ကွယ်မှာ အသင့်ဖွင့်ထားမယ် (Intro ပြီးမှ ခလုတ်မြင်ရမယ်) */}
      <div className={!showIntro ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* ============================================================
          INTRO OVERLAY: Full Screen Video + Save The Date & Names Overlay
         ============================================================ */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro-video-overlay"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0 }}
            onClick={handleStartEnvelope}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* Full Screen Video */}
            <video
              ref={videoRef}
              src="/envelope.mp4"
              playsInline
              muted
              preload="auto"
              onEnded={finishIntro}
              onError={finishIntro}
              className="h-full w-full object-cover"
            />

            {/* စာသားများ ကြည်လင်ထင်ရှားစေရန် အလင်းအမှောင် အလွှာပါး */}
            <div
              className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
                isEnvelopeOpening ? "bg-[#FAF7EE]/45 backdrop-blur-[1px]" : "bg-black/10"
              }`}
            />

            {/* မနှိပ်ရသေးခင် အောက်ခြေခလုတ် */}
            {!isEnvelopeOpening && (
              <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex justify-center">
                <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/95 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#5C4D3C] shadow-md backdrop-blur-xs">
                  ဖိတ်စာဖွင့်ရန် နှိပ်ပါ
                </span>
              </div>
            )}

            {/* ဗီဒီယို စပွင့်တာနဲ့ ဗီဒီယိုပေါ်မှာ ပေါ်လာမယ့် Save The Date နဲ့ စုံတွဲနာမည် */}
            {isEnvelopeOpening && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1.1, ease: "easeOut" }}
                className="pointer-events-none relative z-20 mx-auto max-w-lg px-6 text-center"
              >
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#6E5A44] drop-shadow-xs">
                  SAVE THE DATE
                </p>

                <h1 className="font-serif text-3xl italic leading-snug text-[#2B211E] drop-shadow-sm sm:text-5xl">
                  Shin Thant Ko Ko
                  <span className="my-1.5 block font-serif text-xl not-italic text-[#8C7A6B] sm:text-2xl">
                    &amp;
                  </span>
                  Aye Myat Noe Min
                </h1>

                <div className="mx-auto my-4 h-px w-14 bg-[#8C7A6B]/60" />

                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#2B211E] sm:text-base">
                  DEC 7, 2026
                </p>

                <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-[#5C4D3C]">
                  CEREMON BALLROOM , MANDALAY
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================
          MAIN CONTENT: Intro ဗီဒီယို ပြီးတာနဲ့ တိုက်ရိုက်ပေါ်မည်
         ============================================================ */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          {/* Hero Section */}
          <Hero onOpenInvitation={handleOpenInvitation} isOpen={isOpen} />

          {/* အောက်ဘက် အစိတ်အပိုင်းများ */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                id="main-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <InvitationCard />
                <Venue />
                <WeddingGift />
                <Gallery />
                <RSVP />
                <LoveNote />
                <ContactUs />

                {/* အောက်ဆုံး Footer */}
                <footer className="border-t border-stone-200/60 bg-[var(--theme-soft)] py-12 text-center">
                  <p className="font-serif text-sm italic tracking-widest text-stone-500">
                    Design By{" "}
                    <span className="font-semibold not-italic text-stone-800">
                      Surprise Handmade
                    </span>
                  </p>

                  <div className="mt-2.5">
                    <a
                      href="tel:09970360380"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors duration-200 hover:text-amber-800"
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
        </motion.div>
      )}
    </main>
  );
}