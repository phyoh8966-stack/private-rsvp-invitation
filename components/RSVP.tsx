"use client";

import { FormEvent, useState } from "react";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwTWYW00HkYvJobJ0jitTAen06L47uJHKnwSrrmo3Gbo9m_HHb7v40aAR1evkhckfW-1Q/exec";

export type RSVPEntry = {
  id: string;
  name: string;
  attendance: string;
  guests: string;
  food: string;
  phone: string;
  wish: string;
  submittedAt: string;
};

export default function RSVP() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newEntry: RSVPEntry = {
      id: String(Date.now()),
      name: String(formData.get("name") ?? "").trim(),
      attendance: String(formData.get("attendance") ?? ""),
      guests: String(formData.get("guests") ?? "1"),
      food: String(formData.get("food") ?? "အထူးရွေးချယ်ရန်မရှိပါ"),
      phone: String(formData.get("phone") ?? "").trim(),
      wish: String(formData.get("wish") ?? "").trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(newEntry),
      });

      form.reset();
      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#D4AF37", "#F5EFEB", "#E6B9B2"],
      });
    } catch (submitError) {
      console.error("Unable to save wedding RSVP.", submitError);
      setError("လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို ပေးပို့၍မရပါ။ အင်တာနက်လိုင်း စစ်ဆေးပြီး ထပ်မံကြိုးစားကြည့်ပါ။");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rsvp" className="bg-[var(--theme-soft)] px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="section-kicker">လူကြီးမင်းအတွက် နေရာလေး စီစဉ်ထားပါသည်</p>
          <h2 className="font-display mt-4 text-4xl font-light sm:text-5xl">
            မင်္ဂလာပွဲသို့ ကြွရောက်ချီးမြှင့်ပါမည်လား?
          </h2>
          <p className="mt-4 text-sm leading-7 text-stone-500">
            ၂၀၂၇ ခုနှစ်၊ မေလ (၁) ရက်နေ့ နောက်ဆုံးထား၍ အကြောင်းပြန်ကြားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။ လူကြီးမင်းတို့ ကြွရောက်ချီးမြှင့်ခြင်းသည် ကျွန်ုပ်တို့အတွက် အထူးဂုဏ်ယူဝမ်းမြောက်စရာ ဖြစ်ပါသည်။
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5 bg-[var(--theme-surface)] p-6 sm:p-9">
          <label className="block text-xs text-stone-600">
            လူကြီးမင်း၏ အမည်အပြည့်အစုံ *
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={100}
              className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm text-stone-800 outline-none transition focus:border-[var(--theme-accent)]"
              placeholder="အမည် ထည့်သွင်းပါ"
            />
          </label>

          <fieldset>
            <legend className="mb-3 text-xs text-stone-600">
              မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်ခြင်း ရှိ/မရှိ? *
            </legend>
            <div className="flex flex-wrap gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                <input
                  required
                  type="radio"
                  name="attendance"
                  value="Joyfully accepts"
                  className="accent-[var(--theme-accent)]"
                />{" "}
                ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs has-[:checked]:border-[var(--theme-accent)] has-[:checked]:bg-[var(--theme-soft)]">
                <input
                  required
                  type="radio"
                  name="attendance"
                  value="Regretfully declines"
                  className="accent-[var(--theme-accent)]"
                />{" "}
                မတက်ရောက်နိုင်ပါသဖြင့် ခွင့်လွှတ်ပါရန်
              </label>
            </div>
          </fieldset>

          <div className="grid grid-cols-2 gap-4">
            <label className="text-xs text-stone-600">
              တက်ရောက်မည့် လူဦးရေ
              <select
                name="guests"
                defaultValue="1"
                className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    {number} ဦး
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs text-stone-600">
              အစားအသောက် ရွေးချယ်မှု
              <select
                name="food"
                defaultValue="အထူးရွေးချယ်ရန်မရှိပါ"
                className="mt-2 w-full border-b border-stone-300 bg-transparent py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
              >
                <option value="အထူးရွေးချယ်ရန်မရှိပါ">အထူးရွေးချယ်ရန်မရှိပါ</option>
                <option value="သက်သတ်လွတ် (Vegetarian)">သက်သတ်လွတ် (Vegetarian)</option>
                <option value="သက်သတ်လွတ် (Vegan)">သက်သတ်လွတ် (Vegan)</option>
                <option value="အခြား အစားအသောက်လိုအပ်ချက်">အခြား အစားအသောက်လိုအပ်ချက်</option>
              </select>
            </label>
          </div>

          <label className="block text-xs text-stone-600">
            ဆက်သွယ်ရန် ဖုန်းနံပါတ်
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              className="mt-2 w-full border-b border-stone-300 bg-transparent px-0 py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
              placeholder="အကြောင်းကြားစရာရှိပါက ဆက်သွယ်နိုင်ရန်"
            />
          </label>

          <label className="block text-xs text-stone-600">
            မင်္ဂလာမောင်နှံအတွက် ဆုမွန်ကောင်းစကား{" "}
            <span className="text-stone-400">(မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ပေးပို့မည်)</span>
            <textarea
              name="wish"
              rows={3}
              maxLength={500}
              className="mt-2 w-full resize-y border-b border-stone-300 bg-transparent px-0 py-3 text-sm outline-none focus:border-[var(--theme-accent)]"
              placeholder="ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..."
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}
          {submitted && (
            <p role="status" className="text-sm text-[var(--theme-accent-strong)]">
              ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်နှင့် ဆုမွန်ကောင်းစကားကို မင်္ဂလာမောင်နှံထံ ပေးပို့ပြီးပါပြီ။
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-accent-strong)] px-6 py-3 text-xs font-medium tracking-wide text-white transition hover:bg-[var(--theme-accent)] disabled:opacity-50"
          >
            {submitting ? "ပေးပို့နေပါသည်..." : "အတည်ပြုပေးပို့မည်"} <Send size={13} />
          </button>
        </form>
      </div>
    </section>
  );
}