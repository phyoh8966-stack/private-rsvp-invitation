"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, Gift } from "lucide-react";
import { useState } from "react";

export default function WeddingGift() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyDemoGiftInfo() {
    try {
      await navigator.clipboard.writeText(
        "KBZPay recipient: Aung Ko & May Thu (Demo)\nPhone: 09-XXXXXXXXX"
      );
      setCopyStatus("Demo gift info copied.");
    } catch (copyError) {
      console.error("Unable to copy demo gift information.", copyError);
      setCopyStatus("Copy is unavailable. Please select the account name and phone number to copy them.");
    }
  }

  return (
    <section className="bg-[var(--theme-page)] px-4 py-16 text-center sm:px-6 sm:py-20">
      <div className="mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 shadow-sm sm:p-8"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--theme-soft)] text-[var(--theme-accent)]">
            <Gift className="h-6 w-6" />
          </div>

          <h2 className="text-xl font-bold tracking-wide text-stone-900 sm:text-2xl">
            မင်္ဂလာလက်ဖွဲ့
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-stone-600 sm:text-sm">
            မင်္ဂလာမောင်နှံအား မင်္ဂလာလက်ဖွဲ့ မေတ္တာလက်ဆောင် ပေးပို့လိုပါက KBZPay ဖြင့် scan ဖတ်၍ ပေးပို့နိုင်ပါသည်။
          </p>

          <div className="my-5 mx-auto h-0.5 w-10 rounded-full bg-[var(--theme-accent)] opacity-40" />

          <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl border border-stone-200 shadow-md">
            <Image
              src="/demo-kpay.png"
              alt="Demo KBZPay QR code"
              width={1792}
              height={2400}
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="mt-4 text-xs font-medium tracking-wider text-stone-600">
            Aung Ko &amp; May Thu (Demo)
          </p>
          <p className="mt-1 text-xs text-stone-600">09-XXXXXXXXX</p>
          <button
            type="button"
            onClick={copyDemoGiftInfo}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] px-4 py-2 text-xs font-medium text-[var(--theme-accent-strong)] transition hover:bg-[var(--theme-soft)]"
          >
            {copyStatus === "Demo gift info copied." ? <Check size={14} /> : <Copy size={14} />}
            Copy demo gift info
          </button>
          {copyStatus && (
            <p aria-live="polite" className="mt-2 text-xs text-stone-600">
              {copyStatus}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}