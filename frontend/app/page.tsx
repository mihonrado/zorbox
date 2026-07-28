import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import BranchSection from "@/components/sections/BranchSection";
import MenuSection from "@/components/sections/MenuSection";
import ReservationSection from "@/components/sections/ReservationSection";
import TestimonialSection from "@/components/sections/TestimonialSection";

export default function Home() {
  return (
    <main className="min-h-[100dvh] font-sans overflow-x-hidden flex flex-col bg-background text-foreground">
      <Navbar />
      <Hero />
      <AboutSection />
      <BranchSection />
      <MenuSection />
      <ReservationSection />
      <TestimonialSection />
      <Footer />
    </main>
  );
}
