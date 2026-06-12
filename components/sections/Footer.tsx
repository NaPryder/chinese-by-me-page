import { company } from "@/lib/content";

const socials = [
  { label: "Instagram", handle: company.instagram, href: "https://instagram.com/Chinesebyme" },
  { label: "TikTok", handle: company.tiktok, href: "https://tiktok.com/@chinesebyme" },
  { label: "Facebook", handle: company.facebook, href: "https://facebook.com/ChineseByMe" },
  { label: "X (Twitter)", handle: company.twitter, href: "https://x.com/chinese_byme" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-ink-line/60 bg-ink">
      {/* drifting character watermark */}
      <div
        aria-hidden
        className="zh pointer-events-none absolute inset-x-0 top-4 select-none whitespace-nowrap text-center text-6xl font-bold tracking-[0.5em] text-white/[0.045] md:text-8xl"
      >
        学 旅 梦 友 茶 书 光 桥 知 远
      </div>
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-bold tracking-tight">
              Chinese <span className="text-primary">By Me</span>{" "}
              <span className="zh text-sm text-mist">学在中国</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
              {company.nameTh}
              <br />
              {company.nameEn}
              <br />
              เลขทะเบียน {company.regNumber}
            </p>
            <p className="mt-3 text-sm text-mist">
              พาร์ทเนอร์: {company.university}, {company.city}{" "}
              <span className="zh">{company.cityZh}</span>
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-cloud/60">
              ติดต่อ
            </p>
            <ul className="space-y-2 text-sm text-mist">
              <li>
                <a href={`tel:${company.phone.replace(/-/g, "")}`} className="transition-colors hover:text-cloud">
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-cloud">
                  {company.email}
                </a>
              </li>
              <li className="text-tertiary/80">Line: [รอข้อมูล Line ID / QR]</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-cloud/60">
              ติดตามเรา
            </p>
            <ul className="space-y-2 text-sm text-mist">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-cloud"
                  >
                    {s.label} — {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-line/60 pt-6 text-center text-xs text-mist/70">
          © {new Date().getFullYear()} {company.nameEn} · เริ่มต้นจากเพจสอนภาษาจีนในปี{" "}
          {company.startedTh} สู่โปรแกรมเรียนที่จีนอย่างเต็มรูปแบบ
        </div>
      </div>
    </footer>
  );
}
