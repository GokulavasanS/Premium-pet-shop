import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import LivingPetParade from "@/components/sections/LivingPetParade";
import FeaturedPets from "@/components/sections/FeaturedPets";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HappyFamilies from "@/components/sections/HappyFamilies";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAED] overflow-x-clip">
      <Navbar />
      <Hero />
      <Marquee />
      <LivingPetParade />
      <FeaturedPets />
      <WhyChooseUs />
      <HappyFamilies />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
