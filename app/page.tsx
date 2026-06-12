import JourneyCanvas from "@/components/JourneyCanvas";
import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import WhyUs from "@/components/sections/WhyUs";
import Programs from "@/components/sections/Programs";
import Highlights from "@/components/sections/Highlights";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import Campus from "@/components/sections/Campus";
import Activities from "@/components/sections/Activities";
import Audience from "@/components/sections/Audience";
import Safety from "@/components/sections/Safety";
import Testimonials from "@/components/sections/Testimonials";
import OnlineCourses from "@/components/sections/OnlineCourses";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <JourneyCanvas />
      <Nav />
      <main className="relative">
        {/* บนพื้นมืด: ฉาก 3D มองเห็นด้านหลัง */}
        <Hero />
        <TrustBar />

        {/* ช่วงพื้นสว่าง: เนื้อหาแบบ product-clarity */}
        <WhyUs />
        <Programs />
        <Highlights />

        {/* กลับสู่ฉาก 3D: การเดินทางแบบ pinned scroll */}
        <JourneyTimeline />
        <Campus />

        {/* ช่วงพื้นสว่าง: กิจกรรม กลุ่มเป้าหมาย ความปลอดภัย รีวิว */}
        <Activities />
        <Audience />
        <Safety />
        <Testimonials />
        <OnlineCourses />

        {/* ปิดท้ายบนฉาก 3D: แคมปัสเรืองแสงที่ปลายทาง */}
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
