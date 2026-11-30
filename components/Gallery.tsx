"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, Folder, FolderOpen, X } from "lucide-react";

const photos = [
  { src: "/gallery-1.jpg", alt: "Wedding Memory 1" },
  { src: "/gallery-2.jpg", alt: "Wedding Memory 2" },
  { src: "/gallery-3.jpg", alt: "Wedding Memory 3" },
  { src: "/gallery-4.jpg", alt: "Wedding Memory 4" },
  { src: "/gallery-5.jpg", alt: "Wedding Memory 5" },
  { src: "/gallery-6.jpg", alt: "Wedding Memory 6" },
  { src: "/gallery-7.jpg", alt: "Wedding Memory 7" },
  { src: "/gallery-8.jpg", alt: "Wedding Memory 8" },
  { src: "/gallery-9.jpg", alt: "Wedding Memory 9" },
  { src: "/gallery-10.jpg", alt: "Wedding Memory 10" },

];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);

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

  return (
    <section id="gallery" className="bg-[var(--theme-page)] px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="section-kicker">A few favorite moments</p>
          <h2 className="font-display mt-4 text-5xl font-light sm:text-6xl">Our memories</h2>
        </div>
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            aria-expanded={isAlbumOpen}
            aria-controls="gallery-photos"
            onClick={() => setIsAlbumOpen((open) => !open)}
            className="group w-full overflow-hidden rounded-3xl border border-[var(--theme-border)] bg-[var(--theme-surface)] text-left shadow-sm transition hover:shadow-lg"
          >
            <div className="relative h-48 overflow-hidden sm:h-60">
              <img
                src={photos[0].src}
                alt=""
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[var(--theme-accent)] shadow-md">
                {isAlbumOpen ? <FolderOpen size={21} /> : <Folder size={21} />}
              </div>
              <span className="absolute bottom-4 right-4 rounded-full bg-[var(--theme-soft)] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[var(--theme-accent-strong)]">
                {photos.length} photos
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-7">
              <div>
                <h3 className="font-display text-2xl text-[var(--theme-ink)] sm:text-3xl">
                  Pre-Wedding Album
                </h3>
                <p className="mt-1 text-xs text-stone-500 sm:text-sm">
                  မင်္ဂလာအကြို အမှတ်တရပုံရိပ်များ
                </p>
              </div>
              <ChevronDown
                aria-hidden="true"
                size={20}
                className={`shrink-0 text-[var(--theme-accent)] transition-transform duration-300 ${
                  isAlbumOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          <AnimatePresence initial={false}>
            {isAlbumOpen && (
              <motion.div
                id="gallery-photos"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-5">
                  <div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:gap-4 md:grid-cols-4">
                    {photos.map((photo, index) => (
                      <button
                        type="button"
                        onClick={() => setActive(index)}
                        key={photo.src}
                        aria-label={`View photo: ${photo.alt}`}
                        className="group relative overflow-hidden rounded-xl bg-stone-200"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => setIsAlbumOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-5 py-2.5 text-xs font-medium text-[var(--theme-accent-strong)] transition hover:bg-[var(--theme-soft)]"
                    >
                      <ChevronDown size={15} className="rotate-180" />
                      Close album
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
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
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close gallery"
              className="absolute right-5 top-5 text-white"
            >
              <X size={24} />
            </button>
            <button
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8"
            >
              <ChevronLeft />
            </button>
            {/* Modal ထဲတွင်လည်း photo.src ကို တိုက်ရိုက်ပြသခြင်း */}
            <img
              onClick={(event) => event.stopPropagation()}
              src={photos[active].src}
              alt={photos[active].alt}
              className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
            />
            <button
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8"
            >
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}