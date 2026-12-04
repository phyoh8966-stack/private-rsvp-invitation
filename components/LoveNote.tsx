"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function LoveNote() {
  return (
    <section className="bg-[var(--theme-page)] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-8 text-center shadow-sm sm:p-12"
        >
          {/* ရွှေရောင် အသည်းပုံလေး */}
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-amber-50">
            <Heart className="h-5 w-5 fill-[var(--theme-accent)] text-[var(--theme-accent)]" />
          </div>

          {/* အဓိက ခေါင်းစဉ် */}
          <h2 className="font-display mt-5 text-2xl font-semibold text-stone-800 sm:text-3xl">
            ကျေးဇူးတင်လွှာ
          </h2>

          <div className="my-5 mx-auto h-px w-16 bg-[var(--theme-accent)] opacity-50" />

          {/* ကျေးဇူးတင်စကား အပိုဒ်တို */}
          <p className="mx-auto max-w-md text-xs leading-relaxed text-stone-600 sm:text-sm sm:leading-7">
            ဘုရားသခင်၏ ကျေးဇူးတော်နှင့် ကောင်းချီးမင်္ဂလာအောက်တွင် ကျွန်ုပ်တို့နှစ်ဦး၏ ဘဝခရီးသစ်ကို စတင်လျှောက်လှမ်းမည့် ဤမင်္ဂလာနေ့ရက်မြတ်သို့ မေတ္တာစေတနာအပြည့်ဖြင့် ကြွရောက်ချီးမြှင့် ဆုတောင်းမေတ္တာပို့သပေးကြပါသော နှစ်ဖက်မိဘဆွေမျိုး မိတ်သဟာယ အပေါင်းတို့အား လှိုက်လှဲစွာ အထူးကျေးဇူးတင်ရှိအပ်ပါသည်။
          </p>

          {/* အောက်ခြေ မောင်နှံစာသား */}
          <div className="mt-8 border-t border-stone-100 pt-6">
            <p className="text-xs font-medium tracking-[0.15em] text-[var(--theme-accent)]">
              မေတ္တာမင်္ဂလာအဖြာဖြာဖြင့်
            </p>
            <p className="font-display mt-2 text-base font-semibold text-stone-800 sm:text-lg">
              မောင်ရှင်းသန့်ကိုကို နှင့် မအေးမြတ်နိုးမင်း
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}