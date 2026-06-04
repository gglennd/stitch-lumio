import { BrandOS } from "@/components/landing/brand-os";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Manifesto } from "@/components/landing/manifesto";
import { Studio } from "@/components/landing/studio";
import { Testimonial } from "@/components/landing/testimonial";
import { TrustStrip } from "@/components/landing/trust-strip";
import { Updates } from "@/components/landing/updates";
import { UseCases } from "@/components/landing/use-cases";
import { VisualCollage } from "@/components/landing/visual-collage";
import { AnimatedGroup } from "@/components/motions/animated-group";

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <VisualCollage />
        <AnimatedGroup preset="fade" as="div" asChild="div">
          <Manifesto />
          <BrandOS />
          <Studio />
          <UseCases />
          <Testimonial />
          <Updates />
          <CTA />
        </AnimatedGroup>
      </main>
      <Footer />
    </div>
  );
}
