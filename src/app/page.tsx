import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SecondSection from "@/components/SecondSection";
import ThirdSection from "@/components/ThirdSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <div className="relative h-screen">
        <HeroSection />
      </div>
      <SecondSection />

      <ThirdSection />

      <Footer />
    </div>
  );
}
