"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";
import { company } from "@/lib/content";

export default function FinalCTA() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="relative z-10">
      <div className="mx-auto max-w-4xl px-5 pb-28 pt-8 text-center md:px-8 md:pb-36">
        <p data-reveal className="zh mb-6 text-5xl text-tertiary/60 md:text-6xl">
          出发吧
        </p>
        <h2
          data-reveal
          className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-6xl"
        >
          พร้อมเริ่มต้นการเดินทาง
          <br />
          เรียนรู้ที่จีนแล้วหรือยัง?
        </h2>
        <p
          data-reveal
          className="mx-auto mt-6 max-w-xl text-balance leading-relaxed text-mist md:text-lg"
        >
          คุยกับทีมงานของเรา แล้วหาโปรแกรมเรียนภาษาจีนและวัฒนธรรมระยะสั้น
          ที่เหมาะกับคุณที่สุด
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            data-reveal
            href={`mailto:${company.email}`}
            className="group inline-flex items-center gap-2 rounded-full bg-secondary px-9 py-4 text-base font-semibold text-white shadow-xl shadow-secondary/30 transition-all hover:bg-secondary-deep"
          >
            นัดปรึกษาฟรี
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            data-reveal
            href="#programs"
            className="glass-dark inline-flex items-center gap-2 rounded-full px-9 py-4 text-base font-semibold text-cloud transition-colors hover:bg-white/10"
          >
            ดูโปรแกรมที่กำลังเปิดรับ
          </a>
        </div>

        <div
          data-reveal
          className="mx-auto mt-14 flex max-w-xl flex-col items-center justify-center gap-x-10 gap-y-3 text-sm text-mist sm:flex-row"
        >
          <a
            href={`tel:${company.phone.replace(/-/g, "")}`}
            className="transition-colors hover:text-cloud"
          >
            โทร {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="transition-colors hover:text-cloud"
          >
            {company.email}
          </a>
          <span className="pending text-tertiary">Line: รอข้อมูล Line ID / QR</span>
        </div>
      </div>
    </section>
  );
}
