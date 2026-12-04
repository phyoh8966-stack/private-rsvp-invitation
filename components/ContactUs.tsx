"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";

const contacts = [
  {
    role: "THE GROOM",
    roleMm: "သတို့သား",
    name: "မောင်ရှင်းသန့်ကိုကို",
    phoneDisplay: "09-790 123 456",
    phoneHref: "tel:+959790123456",
    viberHref: "viber://chat?number=%2B959790123456",
  },
  {
    role: "THE BRIDE",
    roleMm: "သတို့သမီး",
    name: "မအေးမြတ်နိုးမင်း",
    phoneDisplay: "09-790 654 321",
    phoneHref: "tel:+959790654321",
    viberHref: "viber://chat?number=%2B959790654321",
  },
];

export default function ContactUs() {
  return (
    <section
      id="contact"
      className="bg-[var(--theme-page)] px-4 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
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
            <span>GET IN TOUCH</span>
          </p>
          <h2 className="font-display mt-3 text-4xl font-light text-[var(--theme-ink)] sm:text-5xl">
            Contact Us
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-stone-500 sm:text-sm">
            မင်္ဂလာပွဲနှင့် ပတ်သက်၍ မေးမြန်းစုံစမ်းလိုပါက မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
            <span className="text-[10px] text-[var(--theme-accent)]">✦</span>
            <span className="h-[1px] w-10 bg-[var(--theme-accent)]/50" />
          </div>
        </motion.div>

        {/* Groom & Bride Contact Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {contacts.map((person, index) => (
            <motion.div
              key={person.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative overflow-hidden rounded-3xl border border-[var(--theme-accent)]/40 bg-[var(--theme-surface)] p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--theme-accent)] hover:shadow-md sm:p-8"
            >
              {/* အတွင်းဘောင် လိုင်းပါး */}
              <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[var(--theme-accent)]/20" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--theme-accent)]">
                {person.role}
              </p>
              <span className="mt-1 inline-block rounded-full bg-[var(--theme-soft)] px-3 py-0.5 text-[11px] font-medium text-stone-600">
                {person.roleMm}
              </span>

              <h3 className="mt-4 text-xl font-bold tracking-wide text-stone-900 sm:text-2xl">
                {person.name}
              </h3>

              <p className="mt-2 font-mono text-sm font-medium tracking-wider text-stone-600">
                {person.phoneDisplay}
              </p>

              {/* Call & Viber Buttons */}
              <div className="mt-6 flex items-center justify-center gap-2.5">
                <a
                  href={person.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--theme-accent-strong)] px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-[var(--theme-accent)] active:scale-95"
                >
                  <Phone size={14} />
                  <span>ဖုန်းခေါ်ရန်</span>
                </a>

                <a
                  href={person.viberHref}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--theme-accent)]/60 bg-[var(--theme-page)] px-4 py-2.5 text-xs font-medium text-[var(--theme-accent-strong)] transition hover:bg-[var(--theme-soft)] active:scale-95"
                >
                  <MessageCircle size={14} />
                  <span>Viber</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}