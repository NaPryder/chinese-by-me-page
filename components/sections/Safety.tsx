"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { safety } from "@/lib/content";

export default function Safety() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative z-10 bg-cloud text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
        <div className="overflow-hidden rounded-[2.5rem] bg-ink p-8 text-cloud md:p-14">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div className="lg:sticky lg:top-28">
              <p data-reveal className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <Icon name="shield" className="h-4 w-4" />
                ความปลอดภัยและการดูแล
              </p>
              <h2
                data-reveal
                className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl"
              >
                ผู้ปกครองวางใจได้
                <br />
                ทุกขั้นตอนของการเดินทาง
              </h2>
              <p data-reveal className="mt-5 text-sm leading-relaxed text-mist md:text-base">
                เราเชื่อว่าประสบการณ์ที่ดีเริ่มจากความปลอดภัย
                ทุกโปรแกรมจึงมีโครงสร้างการดูแลที่ชัดเจน ตั้งแต่ก่อนออกเดินทาง
                จนกลับถึงบ้าน
              </p>
            </div>

            <ul className="space-y-3">
              {safety.map((s) => (
                <li
                  key={s.title}
                  data-reveal
                  className="flex items-start gap-4 rounded-2xl bg-white/[0.05] p-5 transition-colors hover:bg-white/[0.08]"
                >
                  <span className="mt-0.5 inline-flex shrink-0 rounded-xl bg-primary/15 p-2.5 text-primary">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold tracking-tight">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mist">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
