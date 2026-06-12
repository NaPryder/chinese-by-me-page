"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";

/**
 * รีวิวจริงรอข้อมูลจากเจ้าของเว็บ (scaffold: ต้องการรูป + ชื่อ + quote ≥6 คน)
 * ตอนนี้แสดงเป็น placeholder cards ที่ชัดเจนว่ารอข้อมูลจริง
 */
export default function Testimonials() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="reviews" ref={ref} className="relative z-10 bg-cloud text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            เสียงจากนักเรียนของเรา
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            เรื่องราวจากคนที่
            <br />
            เดินทางไปแล้วจริง ๆ
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              data-reveal
              className="rounded-3xl border border-dashed border-ink/15 bg-surface/60 p-7"
            >
              <div className="flex items-center gap-2 text-tertiary">
                {Array.from({ length: 5 }).map((_, s) => (
                  <svg key={s} viewBox="0 0 20 20" className="h-4 w-4 fill-current opacity-25">
                    <path d="m10 1.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
                  </svg>
                ))}
              </div>
              <div className="mt-5 space-y-2.5">
                <div className="h-3 w-full rounded-full bg-ink/[0.07]" />
                <div className="h-3 w-5/6 rounded-full bg-ink/[0.07]" />
                <div className="h-3 w-2/3 rounded-full bg-ink/[0.07]" />
              </div>
              <div className="mt-7 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-ink/[0.07]" />
                <div className="space-y-1.5">
                  <div className="h-2.5 w-24 rounded-full bg-ink/[0.07]" />
                  <div className="h-2.5 w-16 rounded-full bg-ink/[0.07]" />
                </div>
              </div>
              <p className="pending mt-6 text-secondary">
                รอรีวิวจริงจากนักเรียนรุ่นที่ผ่านมา
              </p>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-8 text-center text-sm text-ink/50">
          <Icon name="spark" className="mr-1.5 inline h-4 w-4 text-tertiary" />
          รีวิวพร้อมรูปและชื่อนักเรียนจริงจะอัปเดตเร็ว ๆ นี้ —
          ระหว่างนี้ดูบรรยากาศจริงได้ที่ Instagram <strong>@Chinesebyme</strong>
        </p>
      </div>
    </section>
  );
}
