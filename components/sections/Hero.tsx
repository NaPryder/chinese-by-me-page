"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import Icon from "@/components/Icon";
import { company, seasons } from "@/lib/content";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero-badge]", { y: 24, opacity: 0, duration: 0.8 }, 0.15)
        .from(
          "[data-hero-line]",
          { y: 60, opacity: 0, duration: 1.1, stagger: 0.12 },
          0.3
        )
        .from("[data-hero-sub]", { y: 32, opacity: 0, duration: 0.9 }, 0.85)
        .from("[data-hero-cta]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 1.05)
        .from("[data-hero-chip]", { y: 40, opacity: 0, duration: 1, stagger: 0.15 }, 1.1)
        .from("[data-hero-scroll]", { opacity: 0, duration: 1 }, 1.6);

      // copy gently recedes as the journey begins
      gsap.to("[data-hero-inner]", {
        y: -90,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom 35%",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        data-hero-inner
        className="relative z-10 mx-auto max-w-4xl px-5 pt-24 pb-32 text-center md:px-8"
      >
        <p
          data-hero-badge
          className="glass-dark mx-auto mb-7 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-cloud/90 md:text-sm"
        >
          <Icon name="pin" className="h-4 w-4 text-tertiary" />
          แคมป์เรียนภาษาจีนระยะสั้น · {company.city} {""}
          <span className="zh text-tertiary">{company.cityZh}</span> · ประเทศจีน
        </p>

        <h1 className="text-balance text-4xl font-bold leading-[1.15] tracking-tight md:text-6xl">
          <span data-hero-line className="block">
            เรียนภาษาจีน
          </span>
          <span data-hero-line className="block text-primary">
            สัมผัสวัฒนธรรมจริง
          </span>
          <span data-hero-line className="block">
            เติบโตเกินกว่าห้องเรียน
          </span>
        </h1>

        <p
          data-hero-sub
          className="mx-auto mt-7 max-w-2xl text-balance text-base leading-relaxed text-mist md:text-lg"
        >
          โปรแกรมระยะสั้นที่มหาวิทยาลัยในจีน — สำหรับนักเรียนที่อยากได้ประสบการณ์นานาชาติจริง
          ในการเดินทางที่ปลอดภัย มีทีมดูแล และน่าจดจำ
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            data-hero-cta
            href="#programs"
            className="group inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-3.5 font-semibold text-white shadow-xl shadow-secondary/30 transition-all hover:bg-secondary-deep"
          >
            ดูโปรแกรม
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            data-hero-cta
            href="#contact"
            className="glass-dark inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-cloud transition-colors hover:bg-white/10"
          >
            ปรึกษาทีมงาน
          </a>
        </div>
      </div>

      {/* floating glass chips */}
      <div
        data-hero-chip
        className="floaty absolute left-[6%] top-[24%] z-10 hidden lg:block"
        style={{ "--tilt": "-3deg", animationDelay: "0.4s" } as React.CSSProperties}
      >
        <div className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-2xl">
          <Icon name="plane" className="h-5 w-5 text-primary" />
          <div className="text-left text-sm">
            <p className="font-semibold">กรุงเทพฯ → ต้าเหลียน</p>
            <p className="text-xs text-mist">บินพร้อมกลุ่ม มีทีมดูแลตลอดทาง</p>
          </div>
        </div>
      </div>

      <div
        data-hero-chip
        className="floaty absolute right-[5%] top-[30%] z-10 hidden lg:block"
        style={{ "--tilt": "2.5deg", animationDelay: "1.3s" } as React.CSSProperties}
      >
        <div className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-2xl">
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-ring absolute inset-0 rounded-full" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <div className="text-left text-sm">
            <p className="font-semibold">รุ่น {seasons[0].name}</p>
            <p className="text-xs text-mist">
              {seasons[0].dates} · {seasons[0].status}
            </p>
          </div>
        </div>
      </div>

      <div
        data-hero-chip
        className="floaty absolute bottom-[26%] right-[10%] z-10 hidden xl:block"
        style={{ "--tilt": "-2deg", animationDelay: "2.1s" } as React.CSSProperties}
      >
        <div className="glass-dark flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-2xl">
          <Icon name="certificate" className="h-5 w-5 text-tertiary" />
          <div className="text-left text-sm">
            <p className="font-semibold">ใบประกาศนียบัตร</p>
            <p className="text-xs text-mist">รับเมื่อจบโปรแกรม</p>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div
        data-hero-scroll
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center"
      >
        <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-mist">
          เลื่อนเพื่อเริ่มการเดินทาง
        </p>
        <div className="mx-auto h-9 w-5 rounded-full border border-cloud/25 p-1">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
