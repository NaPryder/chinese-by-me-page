"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { benefits } from "@/lib/content";

export default function WhyUs() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="why"
      ref={ref}
      className="relative z-10 rounded-t-[2.5rem] bg-cloud text-ink md:rounded-t-[3.5rem]"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="max-w-2xl">
          <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            ทำไมต้อง Chinese By Me
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            มากกว่าการเรียนภาษา
            <br />
            คือการเติบโตในโลกจริง
          </h2>
          <p data-reveal className="mt-5 text-base leading-relaxed text-ink/60 md:text-lg">
            เราออกแบบทุกโปรแกรมให้ได้ทั้งภาษา วัฒนธรรม และความมั่นใจ —
            ในสภาพแวดล้อมที่ปลอดภัยและมีทีมดูแลคนไทยตลอดการเดินทาง
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              data-reveal
              className="group rounded-3xl border border-ink/5 bg-surface p-7 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_-12px_rgba(15,23,42,0.18)]"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-primary-soft p-3 text-primary-deep transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon name={b.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
