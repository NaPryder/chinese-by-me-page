import type { Metadata } from "next";
import { Anuphan } from "next/font/google";
import "./globals.css";

const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  variable: "--font-anuphan",
});

export const metadata: Metadata = {
  title:
    "Chinese By Me — แคมป์เรียนภาษาจีนระยะสั้นที่มหาวิทยาลัยในจีน เมืองต้าเหลียน",
  description:
    "โปรแกรมเรียนภาษาจีนและวัฒนธรรมระยะสั้น 2 / 4 / 8 สัปดาห์ ร่วมกับ Dongbei University of Finance and Economics เมืองต้าเหลียน — เดินทางปลอดภัย มีทีมดูแลคนไทยตลอดโปรแกรม",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={anuphan.variable}>
      <body>{children}</body>
    </html>
  );
}
