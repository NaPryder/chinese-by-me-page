"use client";

import { useReveal } from "@/lib/useReveal";
import { journeySteps } from "@/lib/content";

/** All 7 steps shown at once on a vertical gradient rail. */
export default function JourneyTimeline() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="journey" ref={ref} className="relative z-10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="max-w-xl">
          <p data-reveal className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-tertiary">
            เส้นทางของคุณ
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            จากวันที่ตัดสินใจ
            <br />
            ถึงวันที่กลับมาพร้อมความทรงจำ
          </h2>
        </div>

        <ol className="relative mt-16 max-w-3xl">
          {/* gradient rail */}
          <div
            aria-hidden
            className="absolute bottom-6 left-[1.35rem] top-2 w-px bg-gradient-to-b from-primary via-tertiary to-secondary opacity-60 md:left-[1.85rem]"
          />
          {journeySteps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              className="relative flex gap-6 pb-12 last:pb-0 md:gap-9"
            >
              <span className="glass-dark relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold md:h-[3.7rem] md:w-[3.7rem] md:text-base">
                <span className="bg-gradient-to-b from-tertiary to-secondary bg-clip-text text-transparent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div className="pt-1.5 md:pt-3.5">
                <h3 className="text-lg font-bold tracking-tight md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-mist md:text-base">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
