"use client";

import { useReveal } from "@/lib/useReveal";
import { company } from "@/lib/content";

const items = [
  {
    value: "Dongbei University",
    label: "of Finance and Economics — มหาวิทยาลัยพาร์ทเนอร์อย่างเป็นทางการ",
  },
  {
    value: "พ.ศ. 2563",
    label: "เริ่มต้นจากเพจสอนภาษาจีน สู่บริษัทด้านการศึกษา",
  },
  {
    value: "พ.ศ. 2566",
    label: `จดทะเบียนบริษัท เลขทะเบียน ${company.regNumber}`,
  },
  {
    value: "[รอข้อมูล]",
    label: "นักเรียนที่ร่วมเดินทางกับเราแล้ว",
    pending: true,
  },
];

export default function TrustBar() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="relative z-10 border-y border-ink-line/60 bg-ink-soft/70 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} data-reveal className="text-center lg:text-left">
            <p
              className={`text-lg font-bold tracking-tight ${
                item.pending ? "text-mist" : "text-cloud"
              }`}
            >
              {item.value}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-mist">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
