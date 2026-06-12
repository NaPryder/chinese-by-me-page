"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { durations, seasons, company } from "@/lib/content";

export default function Programs() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="programs" ref={ref} className="relative z-10 bg-cloud text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              โปรแกรมเรียนที่จีน
            </p>
            <h2
              data-reveal
              className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              เลือกจังหวะการเดินทาง
              <br />
              ที่เหมาะกับคุณ
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-sm leading-relaxed text-ink/60">
            ทุกโปรแกรมจัดที่ {company.university} เมือง{company.city}{" "}
            <span className="zh">{company.cityZh}</span> ประเทศจีน
          </p>
        </div>

        {/* duration cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {durations.map((d, i) => (
            <div
              key={d.weeks}
              data-reveal
              className={`relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                i === 1
                  ? "bg-ink text-cloud shadow-[0_24px_60px_-16px_rgba(15,23,42,0.45)]"
                  : "border border-ink/5 bg-surface shadow-[0_1px_3px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_44px_-12px_rgba(15,23,42,0.18)]"
              }`}
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                  i === 1 ? "bg-primary text-white" : "bg-primary-soft text-primary-deep"
                }`}
              >
                {d.tag}
              </span>
              <p className="mt-6 text-4xl font-bold tracking-tight">{d.title}</p>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  i === 1 ? "text-mist" : "text-ink/60"
                }`}
              >
                {d.description}
              </p>
              <p className={`pending mt-6 ${i === 1 ? "text-tertiary" : "text-secondary"}`}>
                ราคารอประกาศ — ต่างกันตามรุ่น
              </p>
            </div>
          ))}
        </div>

        {/* seasons */}
        <div data-reveal className="mt-12 overflow-hidden rounded-3xl border border-ink/5 bg-surface shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="border-b border-ink/5 px-7 py-5">
            <h3 className="font-bold tracking-tight">รุ่นที่เปิดรับสมัคร ปี 2026</h3>
          </div>
          {seasons.map((s) => (
            <div
              key={s.name}
              className="flex flex-col gap-3 border-b border-ink/5 px-7 py-5 last:border-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex rounded-xl bg-secondary-soft p-2.5 text-secondary">
                  <Icon name="plane" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold">รุ่น {s.name}</p>
                  <p className="text-sm text-ink/60">
                    {s.dates} · {s.length}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary-deep">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {s.status}
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-cloud transition-colors hover:bg-ink-soft"
                >
                  สอบถามรุ่นนี้
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-6 text-center text-xs text-ink/45">
          ตารางราคาแต่ละรุ่น/ระยะเวลา และรายการสิ่งที่รวมในโปรแกรม
          อยู่ระหว่างการยืนยัน — สอบถามข้อมูลล่าสุดได้จากทีมงานโดยตรง
        </p>
      </div>
    </section>
  );
}
