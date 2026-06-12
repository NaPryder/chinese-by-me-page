"use client";

import { useReveal } from "@/lib/useReveal";
import Icon from "@/components/Icon";

/** Product 2 — คอร์สออนไลน์: scaffold ระบุว่ารายละเอียดทั้งหมดยังรอยืนยัน */
export default function OnlineCourses() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative z-10 rounded-b-[2.5rem] bg-cloud text-ink md:rounded-b-[3.5rem]">
      <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] border border-ink/5 bg-gradient-to-br from-primary-soft via-surface to-tertiary-soft p-8 md:flex-row md:items-center md:p-12"
        >
          <div className="max-w-xl">
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
              <Icon name="language" className="h-4 w-4" />
              ยังไม่พร้อมบินตอนนี้?
            </p>
            <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight md:text-3xl">
              เริ่มเรียนภาษาจีนออนไลน์กับเราได้ก่อน
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/60 md:text-base">
              คอร์สเรียนภาษาจีนออนไลน์กำลังจะเปิดให้ลงทะเบียน —
              รายละเอียดรูปแบบ ระดับ และตารางเรียนอยู่ระหว่างจัดทำ
            </p>
            <p className="pending mt-4 text-secondary">
              รายละเอียดคอร์สออนไลน์รอประกาศ
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-3 font-semibold text-cloud transition-colors hover:bg-ink-soft"
          >
            แจ้งเตือนเมื่อเปิดคอร์ส
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
