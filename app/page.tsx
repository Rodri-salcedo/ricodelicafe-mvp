import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import InfoSection from "@/components/InfoSection";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--brand-cream)" }}>
      <Header />

      {/* Offset for fixed header */}
      <div className="pt-16">
        <HeroSection />
        <InfoSection />

        {/* Section divider */}
        <div className="max-w-5xl mx-auto px-4 mb-6">
          <div
            className="h-px rounded-full"
            style={{ background: "linear-gradient(to right, transparent, #F2E9DC, transparent)" }}
          />
        </div>

        <MenuSection />
      </div>

      <Footer />
    </main>
  );
}
