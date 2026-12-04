"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  Images,
  Sparkles,
  X,
} from "lucide-react";

const photos = [
  { src: "/gallery-1.jpg", alt: "Wedding Memory 1", span: "col-span-2 row-span-2" },
  { src: "/gallery-2.jpg", alt: "Wedding Memory 2", span: "col-span-1 row-span-1" },
  { src: "/gallery-3.jpg", alt: "Wedding Memory 3", span: "col-span-1 row-span-1" },
  { src: "/gallery-4.jpg", alt: "Wedding Memory 4", span: "col-span-1 row-span-2" },
  { src: "/gallery-5.jpg", alt: "Wedding Memory 5", span: "col-span-1 row-span-1" },
  { src: "/gallery-6.jpg", alt: "Wedding Memory 6", span: "col-span-2 row-span-1" },
  { src: "/gallery-7.jpg", alt: "Wedding Memory 7", span: "col-span-1 row-span-1" },
  { src: "/gallery-8.jpg", alt: "Wedding Memory 8", span: "col-span-1 row-span-2" },
  { src: "/gallery-9.jpg", alt: "Wedding Memory 9", span: "col-span-1 row-span-1" },
  { src: "/gallery-10.jpg", alt: "Wedding Memory 10", span: "col-span-2 row-span-1" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  function move(direction: number) {
    setActive((current) =>
      current === null ? null : (current + direction + photos.length) % photos.length
    );
  }

  useEffect(() => {
    if (active === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [active]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) move(1);
    else if (diff < -45) move(-1);
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="bg-[var(--theme-page)] px-4 py-20 sm:px-8 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="section-kicker inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            <span>A FEW FAVORITE MOMENTS</span>
          </p>
          <h2 className="font-display mt-3 text-4xl font-light text-[var(--theme-ink)] sm:text-6xl">
            Our Memories
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
            <span className="text-[10px] text-[var(--theme-accent)]">✦</span>
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
          </div>
        </motion.div>

        {/* ================= VIP 3D STACKED ALBUM COVER ================= */}
        <div className="mx-auto max-w-xl pt-4">
          <div className="relative">
            {/* အနောက်ဘယ်ဘက် စောင်းထွက်နေသော ဓာတ်ပုံကတ် */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 top-4 hidden h-56 w-44 -rotate-6 overflow-hidden rounded-2xl border-4 border-white bg-stone-100 shadow-md transition-transform duration-500 sm:block"
            >
              <img src={photos[1].src} alt="" className="h-full w-full object-cover opacity-90" />
            </div>

            {/* အနောက်ညာဘက် စောင်းထွက်နေသော ဓာတ်ပုံကတ် */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 top-4 hidden h-56 w-44 rotate-6 overflow-hidden rounded-2xl border-4 border-white bg-stone-100 shadow-md transition-transform duration-500 sm:block"
            >
              <img src={photos[2].src} alt="" className="h-full w-full object-cover opacity-90" />
            </div>

            {/* အလယ်ဗဟို VIP Album Cover Card */}
            <button
              type="button"
              aria-expanded={isAlbumOpen}
              aria-controls="gallery-photos"
              onClick={() => setIsAlbumOpen((open) => !open)}
              className="group relative z-10 w-full overflow-hidden rounded-3xl border-2 border-[var(--theme-accent)]/60 bg-[var(--theme-surface)] p-2.5 text-left shadow-lg transition-all duration-500 hover:-translate-y-1 hover:border-[var(--theme-accent)] hover:shadow-xl"
            >
              {/* အတွင်းဘောင် လိုင်းပါး */}
              <div className="overflow-hidden rounded-2xl border border-[var(--theme-accent)]/30">
                {/* Cover Photo */}
                <div className="relative h-56 overflow-hidden sm:h-72">
                  <img
                    src={photos[0].src}
                    alt="Pre-Wedding Album Cover"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  />

                  {/* Top Left VIP Monogram Badge */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-md">
                    <span>S &amp; A</span>
                    <span className="text-amber-300">✦</span>
                    <span>ALBUM</span>
                  </div>

                  {/* Top Right Photo Count Pill */}
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-stone-800 shadow-sm">
                    <Images size={13} className="text-[var(--theme-accent)]" />
                    <span>{photos.length} Photos</span>
                  </div>

                  {/* Bottom Title Overlay on Cover */}
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-amber-200/95">
                        THE COLLECTION
                      </p>
                      <h3 className="font-display mt-0.5 text-2xl font-medium text-white sm:text-3xl">
                        Pre-Wedding Album
                      </h3>
                      <p className="mt-0.5 text-xs text-stone-200">
                        မင်္ဂလာအကြို အမှတ်တရပုံရိပ်များ
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--theme-accent)] px-4 py-2 text-[11px] font-semibold text-white shadow-md transition group-hover:bg-[var(--theme-accent-strong)]">
                      <BookOpen size={14} />
                      <span>{isAlbumOpen ? "ပိတ်မည်" : "ဖွင့်ကြည့်ရန်"}</span>
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* ================= နှိပ်ဖွင့်လိုက်မှ ပေါ်လာမည့် ပုံ ၁၀ ပုံ Collage ================= */}
        <AnimatePresence initial={false}>
          {isAlbumOpen && (
            <motion.div
              id="gallery-photos"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-10">
                <div className="grid auto-rows-[165px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
                  {photos.map((photo, index) => (
                    <motion.button
                      key={photo.src}
                      type="button"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.04 }}
                      onClick={() => setActive(index)}
                      aria-label={`View photo: ${photo.alt}`}
                      className={`group relative overflow-hidden rounded-2xl border border-[var(--theme-accent)]/25 bg-[var(--theme-surface)] p-1.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--theme-accent)]/70 hover:shadow-md ${photo.span}`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-xl bg-stone-200">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-sm">
                            <Expand size={13} />
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Close Album Button */}
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setIsAlbumOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/50 bg-[var(--theme-surface)] px-6 py-2.5 text-xs font-medium text-[var(--theme-accent-strong)] shadow-sm transition hover:bg-[var(--theme-soft)]"
                  >
                    <ChevronUp size={15} />
                    <span>Album ပြန်ပိတ်ရန်</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= Fullscreen Interactive Lightbox Viewer ================= */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
              <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-widest text-white/90">
                {active + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close gallery"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/25"
              >
                <X size={20} />
              </button>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-20 rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/25 sm:left-8"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.img
              key={photos[active].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              src={photos[active].src}
              alt={photos[active].alt}
              className="max-h-[75vh] max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-20 rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/25 sm:right-8"
            >
              <ChevronRight size={22} />
            </button>

            {/* Bottom Thumbnail Strip */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="mt-5 flex max-w-full gap-2 overflow-x-auto px-2 py-1"
            >
              {photos.map((thumb, idx) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    idx === active
                      ? "scale-105 border-[var(--theme-accent)] opacity-100"
                      : "border-transparent opacity-45 hover:opacity-80"
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}