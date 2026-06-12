"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { campusSpots, company } from "@/lib/content";

export default function Campus() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="campus" ref={ref} className="relative z-10">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            ชีวิตในแคมปัส
          </p>
          <h2
            data-reveal
            className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl"
          >
            หนึ่งวันในมหาวิทยาลัยจีน
            <br />
            แบบนักศึกษาจริง
          </h2>
          <p data-reveal className="mt-5 text-balance leading-relaxed text-mist">
            ที่ {company.university} เมือง{company.city} —
            ทุกพื้นที่ของแคมปัสคือห้องเรียนของคุณ
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {campusSpots.map((spot) => (
            <div
              key={spot.title}
              data-reveal
              className="glass-dark group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.09]"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-white/[0.07] p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon name={spot.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold tracking-tight">{spot.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {spot.description}
              </p>
              {spot.pending && (
                <p className="pending mt-4 text-tertiary">{spot.pending}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
