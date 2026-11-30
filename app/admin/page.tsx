"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GOOGLE_SHEET_URL, type RSVPEntry } from "@/components/RSVP";

const ADMIN_SECRET_KEY = "surprise2026";

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const key = searchParams.get("key");

  const [entries, setEntries] = useState<RSVPEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [inputKey, setInputKey] = useState("");
  const [unlocked, setUnlocked] = useState(key === ADMIN_SECRET_KEY);

  useEffect(() => {
    if (key === ADMIN_SECRET_KEY) setUnlocked(true);
  }, [key]);

  useEffect(() => {
    if (!unlocked) return;

    const fetchSheetData = async () => {
      try {
        const res = await fetch(GOOGLE_SHEET_URL);
        const data = (await res.json()) as RSVPEntry[];
        setEntries(data);
      } catch (err) {
        console.error("Failed to fetch Google Sheet RSVPs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSheetData();
  }, [unlocked]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputKey.trim() === ADMIN_SECRET_KEY) {
      setUnlocked(true);
    } else {
      alert("လျှို့ဝှက်နံပါတ် မှားယွင်းနေပါသည်");
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F2] p-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm space-y-4 rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-lg"
        >
          <h1 className="text-xl font-semibold text-stone-800">
            မင်္ဂလာမောင်နှံ သီးသန့်စာမျက်နှာ
          </h1>
          <p className="text-sm text-stone-500">
            RSVP စာရင်းနှင့် ဆုမွန်ကောင်းစကားများ ကြည့်ရှုရန် လျှို့ဝှက်နံပါတ် ရိုက်ထည့်ပါ
          </p>
          <input
            type="password"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="လျှို့ဝှက်နံပါတ်..."
            className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-center focus:border-amber-500 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-amber-700 py-2.5 font-medium text-white transition hover:bg-amber-800"
          >
            ဝင်ရောက်ကြည့်ရှုမည်
          </button>
        </form>
      </div>
    );
  }

  const attendingList = entries.filter((e) => e.attendance === "Joyfully accepts");
  const totalGuests = attendingList.reduce(
    (sum, item) => sum + (Number(item.guests) || 1),
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-4 text-stone-800 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-sm">
          <p className="mb-1 text-xs uppercase tracking-widest text-amber-700">
            Surprise Handmade — Private Dashboard
          </p>
          <h1 className="text-2xl font-bold text-stone-800">
            ဧည့်သည်တော်များ၏ RSVP စာရင်းနှင့် ဆုမွန်ကောင်းစကားများ
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-4">
          <div className="rounded-xl border border-amber-100 bg-white p-4 text-center shadow-sm">
            <p className="text-xs text-stone-500">အကြောင်းပြန်သူ</p>
            <p className="mt-1 text-2xl font-bold text-amber-700">{entries.length} ဦး</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-white p-4 text-center shadow-sm">
            <p className="text-xs text-stone-500">တက်ရောက်မည့် အဖွဲ့</p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">
              {attendingList.length} ဖွဲ့
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-white p-4 text-center shadow-sm">
            <p className="text-xs text-stone-500">စုစုပေါင်း လူဦးရေ</p>
            <p className="mt-1 text-2xl font-bold text-stone-800">{totalGuests} ဦး</p>
          </div>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-stone-500">
            စာရင်းများ ဆွဲယူနေပါသည်...
          </p>
        ) : entries.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-stone-500">
            စာရင်းပေးသွင်းထားသူ မရှိသေးပါ။
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((item) => (
              <div
                key={item.id}
                className="space-y-2 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-semibold text-stone-900">
                    {item.name}
                  </span>
                  {item.phone && (
                    <span className="text-xs text-stone-500">({item.phone})</span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      item.attendance === "Joyfully accepts"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {item.attendance === "Joyfully accepts"
                      ? `တက်ရောက်မည် (${item.guests} ဦး)`
                      : "မတက်ရောက်နိုင်ပါ"}
                  </span>
                  {item.food && item.food !== "အထူးရွေးချယ်ရန်မရှိပါ" && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs text-amber-800">
                      {item.food}
                    </span>
                  )}
                </div>
                {item.wish && (
                  <p className="rounded-r border-l-2 border-amber-400 bg-amber-50/70 py-1.5 pl-3 text-sm text-stone-700">
                    “{item.wish}”
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <AdminDashboardContent />
    </Suspense>
  );
}