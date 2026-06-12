"use client";

import { useReveal } from "@/lib/useReveal";
import { faqs } from "@/lib/content";

export default function FAQ() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="faq" ref={ref} className="relative z-10">
      <div className="mx-auto max-w-3xl px-5 py-24 md:px-8 md:py-32">
        <div className="text-center">
          <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            คำถามที่พบบ่อย
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            สงสัยอะไร ถามได้เลย
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              data-reveal
              className="glass-dark group rounded-2xl"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="shrink-0 text-primary transition-transform duration-300 group-open:rotate-45">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="px-6 pb-6 text-sm leading-relaxed text-mist md:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
