import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Intro from "@/components/site/Intro";
import HotelGrid from "@/components/site/HotelGrid";
import Feature from "@/components/site/Feature";
import Testimonials from "@/components/site/Testimonials";
import Promise from "@/components/site/Promise";
import CTA from "@/components/site/CTA";
import Footer from "@/components/site/Footer";

export default function Index() {
  return (
    <main className="min-h-screen w-full bg-background">
      <Header />
      <Hero />
      <Intro />
      <HotelGrid />
      <Feature />
      <Testimonials />
      <Promise />
      <CTA />
      <Footer />
    </main>
  );
}