"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { audience } from "@/lib/content";

export default function Audience() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative z-10 bg-cloud text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            โปรแกรมนี้เหมาะกับใคร
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            ออกแบบมาเพื่อ
            <br />
            ก้าวแรกในต่างประเทศ
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audience.map((a) => (
            <div
              key={a.title}
              data-reveal
              className="flex items-start gap-5 rounded-3xl border border-ink/5 bg-surface p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_-12px_rgba(15,23,42,0.16)]"
            >
              <span className="mt-0.5 inline-flex shrink-0 rounded-2xl bg-secondary-soft p-3 text-secondary">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold tracking-tight">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
