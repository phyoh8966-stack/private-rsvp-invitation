"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone, Heart } from "lucide-react";
import ContactUs from "@/components/ContactUs";

type IntroStage = "envelope" | "names" | "save-the-date" | "main";

export default function WeddingPage() {
  const [introStage, setIntroStage] = useState<IntroStage>("envelope");
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // public/envelope.mp4 ဖိုင် ထည့်ထားရင် true ပြောင်းပါ (မရှိသေးရင် false ထားပါ)
  const useVideoEnvelope = true;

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

  // Stage 1: စာအိတ်ကို နှိပ်လိုက်တာနဲ့ ဗီဒီယို/Animation စမယ် + သီချင်းစဖွင့်မယ်
  const handleStartEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    startBackgroundMusic();

    if (useVideoEnvelope) {
      const vid = document.getElementById("envelope-video") as HTMLVideoElement | null;
      if (vid) {
        vid.play().catch(() => setIntroStage("names"));
      }
    } else {
      setTimeout(() => {
        setIntroStage("names");
      }, 1500);
    }
  };

  // Stage 2 (Names) နဲ့ Stage 3 (Save The Date) အလိုအလျောက် ကူးပြောင်းမယ်
  useEffect(() => {
    if (introStage === "names") {
      const timer = setTimeout(() => setIntroStage("save-the-date"), 3000);
      return () => clearTimeout(timer);
    }
    if (introStage === "save-the-date") {
      const timer = setTimeout(() => {
        setIntroStage("main");
        setIsOpen(true);
      }, 3200);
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
        {/* STAGE 1: စာအိတ်ပွင့် Animation */}
        {introStage === "envelope" && (
          <motion.div
            key="intro-envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onClick={handleStartEnvelope}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#FAF7EE] cursor-pointer overflow-hidden"
          >
            {useVideoEnvelope ? (
              <>
                <video
                  id="envelope-video"
                  src="/envelope.mp4"
                  playsInline
                  muted
                  preload="auto"
                  onEnded={() => setIntroStage("names")}
                  className="h-full w-full object-cover"
                />
                {!isEnvelopeOpening && (
                  <div className="absolute bottom-16 z-10 flex flex-col items-center gap-2">
                    <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-6 py-2.5 text-[11px] uppercase tracking-[0.25em] text-[#5C4D3C] shadow-md backdrop-blur-sm">
                      ဖိတ်စာဖွင့်ရန် နှိပ်ပါ
                    </span>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-[#FAF7EE]" />
                <motion.div
                  animate={isEnvelopeOpening ? { x: "-100%", opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ clipPath: "polygon(0 0, 52% 50%, 0 100%)" }}
                  className="absolute inset-0 bg-gradient-to-r from-[#EAE5D7] to-[#F3EFE4] shadow-xl"
                />
                <motion.div
                  animate={isEnvelopeOpening ? { x: "100%", opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ clipPath: "polygon(100% 0, 48% 50%, 100% 100%)" }}
                  className="absolute inset-0 bg-gradient-to-l from-[#EAE5D7] to-[#F3EFE4] shadow-xl"
                />
                <motion.div
                  animate={isEnvelopeOpening ? { y: "100%", opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ clipPath: "polygon(0 100%, 50% 48%, 100% 100%)" }}
                  className="absolute inset-0 bg-gradient-to-t from-[#E5DFCF] to-[#F2EEE2] border-t border-[#9E8B76]/30"
                />
                <motion.div
                  animate={isEnvelopeOpening ? { y: "-100%", opacity: 0 } : { y: 0, opacity: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 54%)" }}
                  className="absolute inset-0 bg-gradient-to-b from-[#ECE7D8] to-[#F6F3E8] shadow-md"
                />

                {!isEnvelopeOpening && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10 flex flex-col items-center gap-3 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C5B49E] bg-[#FAF7EE]/90 shadow-md">
                      <Heart className="h-5 w-5 text-[#8C7A6B]" />
                    </div>
                    <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7EE]/90 px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-[#5C4D3C] shadow-sm">
                      ဖိတ်စာဖွင့်ရန် နှိပ်ပါ
                    </span>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        )}

        {/* STAGE 2: စုံတွဲနာမည် Intro Slide */}
        {introStage === "names" && (
          <motion.div
            key="intro-names"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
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
            transition={{ duration: 0.85, ease: "easeOut" }}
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
                  <p className="font-serif italic text-sm tracking-widest text-stone-500">
                    Design By{" "}
                    <span className="font-semibold text-stone-800 not-italic">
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