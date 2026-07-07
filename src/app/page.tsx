import { Hero } from "@/components/sections/Hero";
import { TrustedSkills } from "@/components/sections/TrustedSkills";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Services } from "@/components/sections/Services";
import { WhyHireMe } from "@/components/sections/WhyHireMe";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { About } from "@/components/sections/About";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedSkills />
      <FeaturedWork />
      <Services />
      <WhyHireMe />
      <Process />
      <Testimonials />
      <About />
      <CTASection />
    </>
  );
}
