import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import BentoGrid from "@/components/BentoGrid";
import ProductShowcase from "@/components/ProductShowcase";
import ProductComparison from "@/components/ProductComparison";
import ArtStudio from "@/components/ArtStudio";
import ColorMixer from "@/components/ColorMixer";
import WhyDoms from "@/components/WhyDoms";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import NewLaunches from "@/components/NewLaunches";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Noise overlay for paper-like texture */}
      <div className="noise-overlay" />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <BentoGrid />
        <ProductShowcase />
        <ProductComparison />
        <ArtStudio />
        <ColorMixer />
        <WhyDoms />
        <Testimonials />
        <Gallery />
        <NewLaunches />
        <FaqAccordion />
      </main>
      <Footer />
    </>
  );
}
