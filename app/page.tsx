"use client";

import { useState, useEffect, useRef } from "react";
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

type IntroStage = "envelope" | "names" | "save-the-date" | "main";

export default function WeddingPage() {
  const [introStage, setIntroStage] = useState<IntroStage>("envelope");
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

  // Stage 1: ဗီဒီယိုအကွက်ကို နှိပ်လိုက်တာနဲ့ ဗီဒီယို စဖွင့်မယ် + သီချင်းစဖွင့်မယ်
  const handleStartEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    startBackgroundMusic();

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIntroStage("names");
      });
    } else {
      setIntroStage("names");
    }
  };

  // Stage 2 (Names) နဲ့ Stage 3 (Save The Date) အလိုအလျောက် ကူးပြောင်းမယ်
  useEffect(() => {
    if (introStage === "names") {
      const timer = setTimeout(() => setIntroStage("save-the-date"), 3200);
      return () => clearTimeout(timer);
    }
    if (introStage === "save-the-date") {
      const timer = setTimeout(() => {
        setIntroStage("main");
        setIsOpen(true);
      }, 3400);
      return () => clearTimeout(timer);
    }
  }, [introStage]);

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
      {/* MusicPlayer ကို နောက်ကွယ်မှာ အသင့်ဖွင့်ထားမယ် (Main ရောက်မှ ခလုတ်မြင်ရမယ်) */}
      <div className={introStage === "main" ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* ============================================================
          INTRO OVERLAY (Stage 1 -> Stage 2 -> Stage 3)
         ============================================================ */}
      <AnimatePresence mode="wait">
        {/* STAGE 1: စာအိတ်အကွက်နေရာတွင် ဖိတ်စာပွင့်သည့် Video */}
        {introStage === "envelope" && (
          <motion.div
            key="intro-envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
            onClick={handleStartEnvelope}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2] px-4"
          >
            {/* Video Frame (ယခင် 4-Flap အကွက်နေရာ) */}
            <div className="relative flex h-72 w-80 items-center justify-center overflow-hidden rounded-xl border border-[#DFD2BC] bg-[#FAF6EC] shadow-2xl sm:h-80 sm:w-96">
              <video
                ref={videoRef}
                src="/envelope.mp4"
                playsInline
                muted
                preload="auto"
                onEnded={() => setIntroStage("names")}
                onError={() => setIntroStage("names")}
                className="h-full w-full object-cover"
              />

              {!isEnvelopeOpening && (
                <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
                  <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#5C4D3C] shadow-sm backdrop-blur-xs">
                    ဖိတ်စာဖွင့်ရန် နှိပ်ပါ
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* STAGE 2: စုံတွဲနာမည် Intro Slide */}
        {introStage === "names" && (
          <motion.div
            key="intro-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex flex-col justify-center bg-[#FAF7EE] px-8"
          >
            <div className="mx-auto w-full max-w-md">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="mb-7 text-[11px] uppercase tracking-[0.28em] text-[#8C7A6B]"
              >
                TO THE WEDDING OF
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-left font-serif text-3xl italic text-[#3B2F2F] sm:text-4xl"
              >
                Shin Thant Ko Ko
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="my-4 text-center font-serif text-xl italic text-[#8C7A6B]"
              >
                &amp;
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="text-right font-serif text-3xl italic text-[#3B2F2F] sm:text-4xl"
              >
                Aye Myat Noe Min
              </motion.h1>
            </div>
          </motion.div>
        )}

        {/* STAGE 3: Save The Date Slide */}
        {introStage === "save-the-date" && (
          <motion.div
            key="intro-save-the-date"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#FAF7EE] px-6 text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mb-4 text-xs uppercase tracking-[0.32em] text-[#8C7A6B]"
            >
              SAVE THE DATE
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mb-5 text-3xl font-semibold tracking-[0.2em] text-[#2B211E] sm:text-4xl"
            >
              DEC 7, 2026
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-xs uppercase tracking-[0.24em] text-[#6E5D4F]"
            >
              CEREMON BALLROOM , MANDALAY
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================
          STAGE 4: Intro အဆင့် (၃) ဆင့်လုံး ပြီးမှသာ ဒီ Web ကြီး စပေါ်မည်
         ============================================================ */}
      {introStage === "main" && (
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