"use client";

import { useReveal } from "@/lib/useReveal";
import { activities } from "@/lib/content";

export default function Activities() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative z-10 rounded-t-[2.5rem] bg-cloud text-ink md:rounded-t-[3.5rem]"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              กิจกรรมและวัฒนธรรม
            </p>
            <h2
              data-reveal
              className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              วัฒนธรรมจีน
              <br />
              ที่ได้ลงมือทำจริง
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-sm leading-relaxed text-ink/60">
            ไม่ใช่แค่ดูหรือฟัง — ทุกกิจกรรมออกแบบให้ได้ลองทำด้วยมือตัวเอง
            กับคนท้องถิ่นจริง ๆ
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {activities.map((a, i) => (
            <div
              key={a.title}
              data-reveal
              className={`group relative overflow-hidden rounded-3xl p-6 pt-20 transition-all duration-300 hover:-translate-y-1.5 md:pt-24 ${
                i % 4 === 0
                  ? "bg-ink text-cloud"
                  : i % 4 === 2
                    ? "bg-primary-deep text-white"
                    : "border border-ink/5 bg-surface shadow-[0_1px_3px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_44px_-12px_rgba(15,23,42,0.18)]"
              }`}
            >
              <span
                className={`zh pointer-events-none absolute -top-4 left-4 text-7xl font-bold transition-transform duration-500 group-hover:scale-110 md:text-8xl ${
                  i % 4 === 0
                    ? "text-white/10"
                    : i % 4 === 2
                      ? "text-white/15"
                      : "text-ink/[0.06]"
                }`}
              >
                {a.zh}
              </span>
              <h3 className="relative text-base font-bold tracking-tight md:text-lg">
                {a.title}
              </h3>
              <p
                className={`relative mt-1.5 text-xs leading-relaxed md:text-sm ${
                  i % 4 === 0 || i % 4 === 2 ? "text-white/65" : "text-ink/55"
                }`}
              >
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
