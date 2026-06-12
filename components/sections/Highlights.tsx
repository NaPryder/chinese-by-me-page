"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { highlights } from "@/lib/content";

export default function Highlights() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="relative z-10 rounded-b-[2.5rem] bg-cloud md:rounded-b-[3.5rem]"
    >
      <div className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              อยู่ในโปรแกรมเดียว
            </p>
            <h2
              data-reveal
              className="text-balance text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl"
            >
              ทุกอย่างที่การเดินทาง
              <br />
              ครั้งสำคัญควรมี
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                data-reveal
                className="group relative overflow-hidden rounded-3xl border border-ink/5 bg-surface p-6 text-ink shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_-12px_rgba(15,23,42,0.18)]"
              >
                <span className="zh pointer-events-none absolute -right-1 -top-1 text-7xl font-bold text-ink/4.5 transition-colors group-hover:text-primary/10">
                  {h.zh}
                </span>
                <Icon name={h.icon} className="h-6 w-6 text-primary-deep" />
                <p className="mt-4 text-sm font-bold leading-snug tracking-tight md:text-base">
                  {h.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
