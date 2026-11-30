"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function InvitationCard() {
  const [lang, setLang] = useState<"mm" | "en">("mm");
  const touchStartX = useRef<number | null>(null);

  // ဖုန်းဖြင့် ဘေးသို့ ပွတ်ဆွဲသည့်အခါ ဘာသာစကား ပြောင်းပေးရန်
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 45 && lang === "mm") {
      setLang("en"); // ဘယ်ဘက်သို့ ဆွဲလျှင် English သို့ ပြောင်းရန်
    } else if (diff < -45 && lang === "en") {
      setLang("mm"); // ညာဘက်သို့ ဆွဲလျှင် မြန်မာ သို့ ပြောင်းရန်
    }
    touchStartX.current = null;
  };

  return (
    <section className="bg-[var(--theme-page)] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-xl">
        {/* အပေါ်ဘက် ဘာသာစကား ရွေးချယ်ရန်နှင့် ဘေးသို့ဆွဲရန် လမ်းညွှန် */}
        <div className="mb-6 flex flex-col items-center gap-2.5">
          <div className="inline-flex rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setLang("mm")}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                lang === "mm"
                  ? "bg-[var(--theme-accent)] text-white shadow-sm"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              မြန်မာ
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                lang === "en"
                  ? "bg-[var(--theme-accent)] text-white shadow-sm"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              English
            </button>
          </div>

          <p className="flex items-center gap-1 text-[11px] text-stone-500">
            <ChevronLeft className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
            <span>
              {lang === "mm"
                ? "English ဖိတ်စာကြည့်ရန် ဘေးသို့ဆွဲပါ"
                : "Swipe right for Myanmar invitation"}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
          </p>
        </div>

        {/* ဖိတ်စာကတ် (မုခ်ဦးဘောင်ဒီဇိုင်း) */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-t-full rounded-b-xl border border-[var(--theme-accent)] bg-[var(--theme-surface)] px-6 pt-24 pb-12 text-center shadow-sm sm:px-12 sm:pt-32 sm:pb-16"
        >
          {/* အတွင်းဘောင် အလှလိုင်း */}
          <div className="pointer-events-none absolute inset-2.5 rounded-t-full rounded-b-lg border border-stone-300/80" />

          {lang === "mm" ? (
            /* ================= မြန်မာ ဖိတ်စာ ================= */
            <motion.div
              key="mm"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <h2 className="text-xl font-bold tracking-wider text-stone-900 sm:text-2xl">
                နှစ်ဖက်မိဘများ နှင့် အတူ
              </h2>

              <div className="my-6 mx-auto h-0.5 w-12 bg-[var(--theme-accent)]" />

              <div className="space-y-1 text-sm text-stone-700 sm:text-base">
                <p className="text-xs text-stone-500 sm:text-sm">
                  (ဦးဝုန်ရှန်းမန်)၊ ဦးလျန်းရှန်းအောင် + ဒေါ်ထက်ထက်ကျော် နှင့် မနိန်ဒိမ့်ဝုန် တို့၏ ညီ/မောင်၊
                </p>
                <p className="text-xs text-stone-500 sm:text-sm">
                  မောင်ခန့်ရှန်းမုန် ၏ အကို
                </p>
                <p className="font-semibold text-stone-900">
                  ဦးခိုင်ခိုမန် + ဒေါ်ကျင်းလျန်းဒိမ် တို့၏သား
                </p>
              </div>

              <div className="my-4">
                <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                  မောင်ခုပ်လမ်းထွန်း
                </h3>
                <p className="mt-1 text-xs text-stone-600 sm:text-sm">
                  (အလယ်ရိုးမ ဓမ္မကျမ်းစာကျောင်း ကျောင်းအုပ်ကြီး)
                </p>
              </div>

              <p className="my-3 text-sm font-medium text-stone-600">နှင့်</p>

              <div className="space-y-1 text-sm text-stone-700 sm:text-base">
                <p className="text-xs text-stone-500 sm:text-sm">
                  ဦးသော်ပိုင်စိုး + ဒေါ်အိအိလွင် တို့၏ညီမ
                </p>
                <p className="font-semibold text-stone-900">
                  (ဦးကိုကိုလေး) + ဒေါ်ဇင်မာစိုး တို့၏ သမီး
                </p>
              </div>

              <div className="my-4">
                <h3 className="text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                  မချယ်ရီလွင်
                </h3>
                <p className="mt-1 text-xs text-stone-600 sm:text-sm">
                  (MTC ဒုတိယနှစ်)
                </p>
              </div>

              <p className="mt-8 text-xs leading-relaxed text-stone-700 sm:text-sm">
                တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့ တက်ရောက်အားပေးကြပါရန် နွေးထွေးစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
              </p>

              <div className="mt-6 rounded-md bg-stone-50 px-4 py-3 text-xs italic leading-relaxed text-stone-600 sm:text-sm">
                <p className="mb-1 font-semibold not-italic text-stone-700">
                  ရှင်မဿဲခရစ်ဝင် ၁၉:၆
                </p>
                <p>
                  “ထို့ကြောင့် လင်မယားတို့သည် နှစ်ဦး မဟုတ် တဦးတည်းဖြစ်၏။ ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်ဟု မိန့်တော်မူ၏။”
                </p>
              </div>

              <div className="mt-6 space-y-1 border-t border-stone-200 pt-4 text-xs text-stone-600 sm:text-sm">
                <p className="font-semibold text-stone-800">
                  နေ့ရက် - ၀၁. ၀၁. ၂၀၂၇ ( သောကြာနေ့ )
                </p>
                <p>အချိန် - နံနက် (၀၉ : ၀၀) နာရီမှ နေ့လည် (၁၂ : ၀၀) နာရီထိ။</p>
                <p className="pt-1 text-stone-700">
                  နေရာ - ၆၉ x ၂၇ ထောင့်၊ သတ္တမနေ့အသင်းတော်၊
                  <br />
                  ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးတိုင်း။
                </p>
              </div>
            </motion.div>
          ) : (
            /* ================= ENGLISH INVITATION ================= */
            <motion.div
              key="en"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--theme-accent)]">
                You are invited to the wedding of
              </p>
              <h2 className="font-display mt-1 text-xl font-bold tracking-wider text-stone-900 sm:text-2xl">
                THAWN & CHERRY
              </h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
                Together with their families
              </p>

              <div className="my-5 mx-auto h-0.5 w-12 bg-[var(--theme-accent)]" />

              {/* Groom */}
              <div className="my-4 space-y-1">
                <h3 className="font-display text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                  KHUP LAM THAWN
                </h3>
                <p className="text-xs font-semibold text-stone-800 sm:text-sm">
                  Son of U Khai Kho Mang + Daw Ciin Lian Dim
                </p>
                <p className="mx-auto max-w-md text-[11px] leading-relaxed text-stone-500 sm:text-xs">
                  Brother of (U Vung Sian Mang), U Lian Sian Aung + Daw Htet Htet Kyaw, Ma Ning Deih Vung & Mg Khant Sian Mung
                </p>
              </div>

              <p className="font-display my-2 text-lg italic text-[var(--theme-accent)]">&</p>

              {/* Bride */}
              <div className="my-4 space-y-1">
                <h3 className="font-display text-2xl font-bold tracking-wide text-stone-900 sm:text-3xl">
                  Cherry Lwin
                </h3>
                <p className="text-xs font-semibold text-stone-800 sm:text-sm">
                  Daughter of (U Ko Ko Lay) + Daw Zin Mar Soe
                </p>
                <p className="text-[11px] text-stone-500 sm:text-xs">
                  Younger Sister of U Thaw Paing Soe + Daw Ei Ei Lwin
                </p>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-stone-700 sm:text-sm">
                By the grace of God, we joyfully request the honour of your presence to celebrate our wedding and our blessings.
              </p>

              {/* Bible Verse */}
              <div className="mt-5 rounded-md bg-stone-50 px-4 py-3 text-xs italic leading-relaxed text-stone-600 sm:text-sm">
                <p className="mb-1 font-semibold not-italic text-stone-700">
                  Matthew 19:6 (NIV)
                </p>
                <p>
                  “So they are no longer two, but one flesh. Therefore, what God has joined together, let no one separate.”
                </p>
              </div>

              {/* Date, Time, Address */}
              <div className="mt-6 space-y-1 border-t border-stone-200 pt-4 text-xs text-stone-600 sm:text-sm">
                <p className="font-semibold text-stone-800">
                  Date: Friday, 1st January 2027
                </p>
                <p>Time: 9:00 AM</p>
                <p className="pt-1 text-stone-700">
                  <span className="font-semibold">Address:</span> Mandalay SDA Church
                  <br />
                  27th x 68th St. Chan Aye Thar Zan Township, Mandalay.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}