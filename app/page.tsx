import { Navigation } from "@/components/landing/navigation"
import { HeroSection } from "@/components/landing/hero-section"
import { CaseStudiesSection } from "@/components/landing/case-studies-section"
import { WorkSection } from "@/components/landing/work-section"
import { TechStackSection } from "@/components/landing/tech-stack-section"
import { ExperienceSection } from "@/components/landing/experience-section"
import { FaqSection } from "@/components/landing/faq-section"
import { ContactSection } from "@/components/landing/contact-section"
import { FooterSection } from "@/components/landing/footer-section"

export default function Home() {
  // overflow-x-clip (not -hidden): -hidden turns <main> into a scroll
  // container, which stops position: sticky from working inside it
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Navigation />
      <HeroSection />
      <CaseStudiesSection />
      <WorkSection />
      <ExperienceSection />
      <TechStackSection />
      <FaqSection />
      <ContactSection />
      <FooterSection />
    </main>
  )
}
