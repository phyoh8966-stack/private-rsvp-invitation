"use client";

import { useEffect, useRef, useState } from "react";
import { Disc3, MapPin } from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/xASwtFoJ8qmdb3J59?g_st=iv";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => {
      setIsPlaying(true);
      // သီချင်းစဖွင့်ပြီး ၂.၅ စက္ကန့်အကြာတွင် စာသားကို အလိုအလျောက် ခေါက်သိမ်းရန်
      setTimeout(() => setShowLabel(false), 2500);
    };
    const handlePause = () => {
      setIsPlaying(false);
      setShowLabel(true);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
      <audio
        id="bg-audio"
        ref={audioRef}
        src="/music.mp3?v=thawn_cherry_v3"
        loop
        preload="auto"
        playsInline
      />

      {/* အပေါ်ဘက် Google Maps GPS ခလုတ် (ဓာတ်ပြားခလုတ် အပေါ်တည့်တည့်) */}
      <div className="rounded-full border border-stone-200/80 bg-white/85 p-1.5 shadow-md backdrop-blur-md">
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open venue location in Google Maps"
          title="မင်္ဂလာခန်းမ တည်နေရာကြည့်ရန်"
          className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white shadow-sm transition hover:scale-105 active:scale-95"
        >
          <MapPin size={18} />
        </a>
      </div>

      {/* အောက်ဘက် ဓာတ်ပြားပုံ သီချင်းခလုတ် */}
      <div className="flex items-center gap-2 rounded-full border border-stone-200/80 bg-white/85 p-1.5 shadow-md backdrop-blur-md transition-all duration-300">
        {showLabel && (
          <span className="sr-only text-[11px] font-medium text-stone-700 sm:not-sr-only sm:pl-2.5 sm:pr-1">
            {isPlaying ? "မင်္ဂလာတေးသံ ဖွင့်ထားပါသည်" : "မင်္ဂလာတေးသံ နားဆင်ရန်"}
          </span>
        )}

        <button
          type="button"
          onClick={toggleMusic}
          className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] text-white shadow-sm transition hover:scale-105 active:scale-95"
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
        >
          <Disc3 size={18} className={isPlaying ? "animate-spin" : ""} />
        </button>
      </div>
    </div>
  );
}