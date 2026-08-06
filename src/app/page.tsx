import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Methodology from "@/components/Methodology";
import PricingPlans from "@/components/PricingPlans";
import Footer from "@/components/Footer";
import BackgroundScene from "@/components/BackgroundScene";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <BackgroundScene />
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Methodology />
        <PricingPlans />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
