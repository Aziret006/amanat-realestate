import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CityShowcaseSlider } from "@/components/city-showcase-slider"
import { FeaturedProperties } from "@/components/featured-properties"
import { WhyChooseUs } from "@/components/why-choose-us"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CityShowcaseSlider />
      <FeaturedProperties />
      <WhyChooseUs />
      <CTASection />
      <Footer />
    </main>
  )
}
