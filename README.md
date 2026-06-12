# Chinese By Me — Website

เว็บไซต์โปรแกรมแคมป์เรียนภาษาจีนระยะสั้นที่เมืองต้าเหลียน ประเทศจีน
ข้อมูลทั้งหมดอ้างอิงจาก [SCAFFOLD.md](./SCAFFOLD.md) — แก้ข้อเท็จจริงที่นั่นก่อนเสมอ

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Three.js — ฉาก 3D สนามอักษรจีนลอย + หมุดต้นทาง + กลุ่มอักษรขนาดใหญ่ที่ปลายทาง (กล้องเคลื่อนตาม scroll)
- GSAP ScrollTrigger — section reveals (timeline แสดงครบ 7 ขั้นตอนพร้อมกัน ไม่มี pinned scroll)
- Design system: **InsightDeck** — ดู [DESIGN.md](./DESIGN.md)

## Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

## โครงสร้าง

- `app/page.tsx` — landing page ประกอบจาก sections
- `components/JourneyCanvas.tsx` — ฉาก Three.js พื้นหลัง (fixed, scroll-driven)
- `components/sections/*` — Hero, TrustBar, WhyUs, Programs, Highlights, JourneyTimeline (pinned), Campus, Activities, Audience, Safety, Testimonials, OnlineCourses, FAQ, FinalCTA, Footer
- `lib/content.ts` — ข้อความ/ข้อมูลทั้งหมดจาก scaffold (แก้ copy ที่นี่)

## ข้อมูลที่ยังรอ (ดู SCAFFOLD.md §Placeholders)

ราคาแต่ละรุ่น · สิ่งที่รวม/ไม่รวม · รีวิวจริง · Line ID/QR · จำนวนนักเรียนสะสม · รายละเอียดคอร์สออนไลน์ — ทุกจุดบนเว็บถูกมาร์กด้วย badge "รอประกาศ/รอข้อมูล"
