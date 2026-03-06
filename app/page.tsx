import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ClientLogos } from "@/components/client-logos"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { OurCollectionSection } from "@/components/products-we-launch-section"
import { ImpactHighlightsSection } from "@/components/impact-highlights-section"
import { FuturePersonalCareSection } from "@/components/future-personal-care-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10">
          <Header />
          <Hero />
        </div>
      </section>
      <ClientLogos />
      <WhyChooseUsSection />
      <OurCollectionSection />
      <ImpactHighlightsSection />
      <FuturePersonalCareSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
