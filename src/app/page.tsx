import { SceneCanvas } from '@/components/canvas/SceneCanvas';
import { CustomizerSection } from '@/components/ui/CustomizerSection';
import { FeaturesSection } from '@/components/ui/FeaturesSection';
import { HeroSection } from '@/components/ui/HeroSection';
import { Modals } from '@/components/ui/Modals';
import { Navbar } from '@/components/ui/Navbar';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { SpecsFooterSection } from '@/components/ui/SpecsFooterSection';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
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
