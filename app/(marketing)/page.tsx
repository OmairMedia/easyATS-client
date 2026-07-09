import { Hero } from "@/components/landing/Hero"
import { SocialProof } from "@/components/landing/SocialProof"
import { Features } from "@/components/landing/Features"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { ATSCheckerPreview } from "@/components/landing/ATSCheckerPreview"
import { TemplatesGallery } from "@/components/landing/TemplatesGallery"
import { AIFeatures } from "@/components/landing/AIFeatures"
import { Pricing } from "@/components/landing/Pricing"
import { ComparisonTable } from "@/components/landing/ComparisonTable"
import { FAQ } from "@/components/landing/FAQ"
import { FinalCTA } from "@/components/landing/FinalCTA"

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ATSCheckerPreview />
      <AIFeatures />
      <TemplatesGallery />
      <Pricing />
      <ComparisonTable />
      <FAQ />
      <FinalCTA />
    </>
  )
}
