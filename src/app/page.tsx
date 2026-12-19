import { Modals } from "@/components/ui/Modals";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/ui/HeroSection";
import { SceneCanvas } from "@/components/canvas/SceneCanvas";
import { FeaturesSection } from "@/components/ui/FeaturesSection";
import { CustomizerSection } from "@/components/ui/CustomizerSection";
import { SpecsFooterSection } from "@/components/ui/SpecsFooterSection";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";

import { BASE_PRICE_USD } from "@/lib/constants";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    image: `${siteUrl}/opengraph-image`,
    url: siteUrl,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      price: BASE_PRICE_USD,
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
      url: siteUrl,
    },
  };

  return (
    <SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="relative min-h-screen w-full bg-[#151618] text-[#F1F5F9]">
        {/* Fixed Full-Screen Dark Matte Graphite 3D Studio Canvas */}
        <SceneCanvas />

        {/* Subtle Ambient Vignette Depth */}
        <div
          className="ambient-vignette pointer-events-none fixed inset-0 z-[1]"
          aria-hidden="true"
        />

        {/* Sleek Transparent / Frosted Top Navbar */}
        <Navbar />

        {/* 4 Scrollable Quiet-Luxury HTML Sections */}
        <main className="relative z-10 w-full">
          <HeroSection />
          <FeaturesSection />
          <CustomizerSection />
          <SpecsFooterSection />
        </main>

        {/* Interactive Modals */}
        <Modals />
      </div>
    </SmoothScrollProvider>
  );
}
