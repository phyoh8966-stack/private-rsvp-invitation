"use client";

import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function FloralBranchSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M95 205C72 175 45 130 48 75C50 45 64 22 78 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M52 145C32 142 18 130 14 115C28 116 42 126 52 145Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M48 112C26 105 14 90 12 74C26 78 40 90 48 112Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M51 78C34 66 26 50 28 35C40 43 48 58 51 78Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M58 130C76 122 92 108 98 92C84 94 68 108 58 130Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M50 96C68 85 82 70 86 54C72 58 58 72 50 96Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M62 56C78 46 88 32 90 18C78 22 67 36 62 56Z"
        stroke="currentColor"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="78" cy="10" r="2.5" fill="currentColor" />
      <circle cx="14" cy="115" r="1.8" fill="currentColor" />
      <circle cx="98" cy="92" r="1.8" fill="currentColor" />
    </svg>
  );
}

function CornerVineSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 82C12 48 34 22 82 10"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M24 58C14 48 12 36 16 26C24 34 26 46 24 58Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M46 34C38 22 40 12 46 6C52 14 52 24 46 34Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M32 52C44 54 56 48 64 38C52 38 40 42 32 52Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="82" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}

export default function InvitationCard() {
  return (
    <section className="bg-[var(--theme-page)] px-4 py-12 sm:px-8 sm:py-20 overflow-hidden">
      <div className="relative mx-auto max-w-xl">
        {/* ဘယ်ဘက် အပြင်ဘေး ဒေါင်လိုက်စာတန်း */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-1/2 hidden -translate-y-1/2 items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--theme-accent)]/75 [writing-mode:vertical-rl] rotate-180 md:flex"
        >
          <span>WEDDING INVITATION</span>
          <span className="h-10 w-[1px] bg-[var(--theme-accent)]/40" />
        </div>

        {/* ညာဘက် အပြင်ဘေး ဒေါင်လိုက်စာတန်း */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--theme-accent)]/75 [writing-mode:vertical-rl] md:flex"
        >
          <span className="h-10 w-[1px] bg-[var(--theme-accent)]/40" />
          <span>07 . 12 . 2026</span>
        </div>

        {/* မုခ်ဦးအခုံး အပြင်ဘေး ပန်းခက် (ဘယ် & ညာ) */}
        <FloralBranchSVG className="pointer-events-none absolute -left-3 top-6 z-10 h-36 w-20 text-[var(--theme-accent)] opacity-75 sm:-left-6 sm:top-8 sm:h-48 sm:w-24" />
        <FloralBranchSVG className="pointer-events-none absolute -right-3 top-6 z-10 h-36 w-20 -scale-x-100 text-[var(--theme-accent)] opacity-75 sm:-right-6 sm:top-8 sm:h-48 sm:w-24" />

        {/* ဖိတ်စာကတ် (VIP မုခ်ဦးဘောင်ဒီဇိုင်း) */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative overflow-hidden rounded-t-full rounded-b-2xl border-2 border-[var(--theme-accent)] bg-[var(--theme-surface)] px-6 pt-16 pb-12 text-center shadow-md sm:px-12 sm:pt-24 sm:pb-16"
        >
          {/* အတွင်းဘောင် နှစ်ထပ် အလှလိုင်း */}
          <div className="pointer-events-none absolute inset-2.5 rounded-t-full rounded-b-xl border border-[var(--theme-accent)]/45" />
          <div className="pointer-events-none absolute inset-4 rounded-t-full rounded-b-lg border border-stone-300/60" />

          {/* ဘေးဘောင် အလယ်တည့်တည့် ရွှေရောင်စိန်ပွင့်လေးများ */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 text-xs text-[var(--theme-accent)]"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-[var(--theme-accent)]"
          >
            ✦
          </span>

          {/* အောက်ခြေ ဘယ်/ညာ ထောင့်ကနုတ်ပန်းခက် */}
          <CornerVineSVG className="pointer-events-none absolute bottom-3 left-3 h-16 w-16 -rotate-90 text-[var(--theme-accent)] opacity-55 sm:h-20 sm:w-20" />
          <CornerVineSVG className="pointer-events-none absolute bottom-3 right-3 h-16 w-16 rotate-180 text-[var(--theme-accent)] opacity-55 sm:h-20 sm:w-20" />

          {/* မုခ်ဦးထိပ်ဆုံး Monogram Crest တံဆိပ်ဝိုင်း (S & A) */}
          <div className="mx-auto mb-5 flex flex-col items-center">
            <span className="mb-1.5 text-[10px] tracking-[0.35em] text-[var(--theme-accent)]">
              ✦ ❖ ✦
            </span>
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[var(--theme-accent)] bg-[var(--theme-page)]/80 shadow-sm sm:h-20 sm:w-20">
              <div className="absolute inset-1 rounded-full border border-[var(--theme-accent)]/40" />
              <span className="font-display text-lg font-semibold tracking-widest text-stone-800 sm:text-xl">
                S<span className="mx-0.5 text-sm italic text-[var(--theme-accent)]">&amp;</span>A
              </span>
            </div>
          </div>

          {/* ================= မြန်မာ VIP Sample ဖိတ်စာ ================= */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <h2 className="text-xl font-bold tracking-wider text-stone-900 sm:text-2xl">
              နှစ်ဖက်မိဘများ နှင့် အတူ
            </h2>

            <div className="my-5 flex items-center justify-center gap-2">
              <span className="h-[1px] w-10 bg-[var(--theme-accent)]/60" />
              <span className="text-[10px] text-[var(--theme-accent)]">✦</span>
              <span className="h-[1px] w-10 bg-[var(--theme-accent)]/60" />
            </div>

            {/* Groom & Parents */}
            <div className="space-y-1 text-sm text-stone-700 sm:text-base">
              <p className="text-xs text-stone-500 sm:text-sm">
                ဦးမင်းသိန်း + ဒေါ်ခင်သီတာ တို့၏ ညီ/မောင်၊
              </p>
              <p className="text-xs text-stone-500 sm:text-sm">
                မောင်ကောင်းခန့်သူ ၏ အစ်ကို
              </p>
              <p className="font-semibold text-stone-900">
                ဦးကျော်ဇော + ဒေါ်အေးမြတ်မွန် တို့၏သား
              </p>
            </div>

            <div className="my-4">
              <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                မောင်ရှင်းသန့်ကိုကို
              </h3>
              <p className="mt-1 text-xs text-stone-600 sm:text-sm">
                B.E. (Civil)
              </p>
            </div>

            <p className="my-3 text-sm font-medium text-[var(--theme-accent-strong)]">
              နှင့်
            </p>

            {/* Bride & Parents */}
            <div className="space-y-1 text-sm text-stone-700 sm:text-base">
              <p className="text-xs text-stone-500 sm:text-sm">
                ဦးသီဟစိုး + ဒေါ်နွယ်နီအောင် တို့၏ညီမ
              </p>
              <p className="font-semibold text-stone-900">
                ဦးတင်မောင် + ဒေါ်မေသူဇာ တို့၏ သမီး
              </p>
            </div>

            <div className="my-4">
              <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                မအေးမြတ်နိုးမင်း
              </h3>
              <p className="mt-1 text-xs text-stone-600 sm:text-sm">
                B.Com. (Hons)
              </p>
            </div>

            <p className="mt-8 text-xs leading-relaxed text-stone-700 sm:text-sm">
              တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့ တက်ရောက်အားပေးကြပါရန် နွေးထွေးစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
            </p>

            <div className="mt-6 rounded-xl border border-stone-200/70 bg-stone-50/90 px-4 py-3.5 text-xs italic leading-relaxed text-stone-600 sm:text-sm">
              <p className="mb-1 font-semibold not-italic text-stone-700">
                ရှင်မဿဲခရစ်ဝင် ၁၉:၆
              </p>
              <p>
                “ထို့ကြောင့် လင်မယားတို့သည် နှစ်ဦး မဟုတ် တဦးတည်းဖြစ်၏။ ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်ဟု မိန့်တော်မူ၏။”
              </p>
            </div>

            <div className="mt-6 space-y-1 border-t border-stone-200 pt-4 text-xs text-stone-600 sm:text-sm">
              <p className="font-semibold text-stone-800">
                နေ့ရက် - ၀၇. ၁၂. ၂၀၂၆ ( တနင်္လာနေ့ )
              </p>
              <p>အချိန် - နံနက် (၀၉ : ၀၀) နာရီမှ နေ့လည် (၁၂ : ၀၀) နာရီထိ။</p>
              <p className="pt-1 text-stone-700">
                နေရာ - Ceremon Ballroom,
                <br />
                ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}