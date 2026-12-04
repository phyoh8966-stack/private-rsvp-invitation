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
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";

type IntroStage = "envelope" | "names" | "save-the-date" | "main";

export default function WeddingPage() {
  const [introStage, setIntroStage] = useState<IntroStage>("envelope");
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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

  // Stage 1: စာအိတ်ကို နှိပ်လိုက်တာနဲ့ ၄ ဖက်လုံး ဖြည်းဖြည်းချင်း ပွင့်မယ် + သီချင်းစဖွင့်မယ်
  const handleStartEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    startBackgroundMusic();

    setTimeout(() => {
      setIntroStage("names");
    }, 6500);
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
        {/* STAGE 1: 4-Flap Slow Opening Envelope */}
        {introStage === "envelope" && (
          <motion.div
            key="intro-envelope"
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1 }}
            onClick={handleStartEnvelope}
            style={{ perspective: 1200 }}
            className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#F5EFE2]"
          >
            {/* 4-Flap 4.0s-4.5s Slow Opening Envelope */}
            <div className="relative flex h-72 w-80 items-center justify-center rounded-xl border border-[#DFD2BC] bg-[#FAF6EC] shadow-2xl sm:h-80 sm:w-96">
              {/* Inner Invitation Card */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 1.03, opacity: 1 }
                    : { scale: 0.96, opacity: 0.95 }
                }
                transition={{ duration: 4.2, ease: "easeOut" }}
                className="absolute inset-4 flex flex-col items-center justify-center rounded-lg border border-amber-300/70 bg-white p-5 text-center shadow-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#9A8468]">
                  WEDDING INVITATION
                </p>
                <p className="mt-3 font-serif text-xl italic text-[#3B2F2F]">
                  Shin Thant &amp; Aye Myat
                </p>
                <div className="my-3 h-px w-10 bg-amber-300/70" />
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#7A6855]">
                  DEC 7, 2026
                </p>
              </motion.div>

              {/* Left Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateY: -175, opacity: 0 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 4.0, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "left",
                  clipPath: "polygon(0 0, 52% 50%, 0 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-10 rounded-l-xl bg-[#EFE6D5] shadow-sm"
              />

              {/* Right Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateY: 175, opacity: 0 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{ duration: 4.0, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "right",
                  clipPath: "polygon(100% 0, 48% 50%, 100% 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-10 rounded-r-xl bg-[#EAE0CC] shadow-sm"
              />

              {/* Bottom Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateX: -175, opacity: 0 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 4.3, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "bottom",
                  clipPath: "polygon(0 100%, 50% 48%, 100% 100%)",
                }}
                className="pointer-events-none absolute inset-0 z-20 rounded-b-xl bg-[#F4ECDC] shadow-inner"
              />

              {/* Top Flap */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { rotateX: 175, opacity: 0 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 4.5, delay: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
                style={{
                  transformOrigin: "top",
                  clipPath: "polygon(0 0, 100% 0, 50% 54%)",
                }}
                className="pointer-events-none absolute inset-0 z-20 rounded-t-xl bg-gradient-to-b from-[#E5D7BE] to-[#EFE5D1] shadow-md"
              />

              {/* Gold Wax Seal Button */}
              <motion.div
                animate={
                  isEnvelopeOpening
                    ? { scale: 0.5, opacity: 0 }
                    : { scale: [1, 1.06, 1], opacity: 1 }
                }
                transition={
                  isEnvelopeOpening
                    ? { duration: 1.5, ease: "easeOut" }
                    : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                }
                className="relative z-30 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E6C77A] bg-gradient-to-br from-[#D4AF37] via-[#C59B27] to-[#9E7816] text-white shadow-lg"
              >
                <span className="font-serif text-sm font-semibold tracking-widest text-[#FFF8E7]">
                  S&amp;A
                </span>
              </motion.div>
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