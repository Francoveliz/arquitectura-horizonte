import { Navigation } from "@/shared/components/Navigation"
import { Footer } from "@/shared/components/Footer"
import { ScrollToTop } from "@/shared/components/ScrollToTop"
import { Hero } from "../components/Hero"
import { TrustedBy } from "../components/TrustedBy"
import { Benefits } from "../components/Benefits"
import { Demo } from "../components/Demo"
import { Testimonials } from "../components/Testimonials"
import { Pricing } from "../components/Pricing"
import { FinalCTA } from "../components/FinalCTA"
import Contact from "../components/Contact"

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <Benefits />
        <Demo />
        <Testimonials />
        {/* <Pricing /> */}
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
