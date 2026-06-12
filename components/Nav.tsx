"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#why", label: "ทำไมต้องเรา" },
  { href: "#programs", label: "โปรแกรม" },
  { href: "#journey", label: "การเดินทาง" },
  { href: "#campus", label: "ชีวิตในแคมปัส" },
  { href: "#faq", label: "คำถามที่พบบ่อย" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight">
            Chinese <span className="text-primary">By Me</span>
          </span>
          <span className="zh hidden text-xs text-mist sm:inline">学在中国</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm text-cloud/80 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-cloud">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-secondary/25 transition-all hover:bg-secondary-deep hover:shadow-secondary/40"
        >
          ปรึกษาฟรี
        </a>
      </nav>
    </header>
  );
}
