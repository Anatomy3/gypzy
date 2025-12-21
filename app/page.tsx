"use client"

import { Suspense } from "react"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { CollectionStrip } from "@/components/collection-strip"
import { UmkmSection } from "@/components/umkm-section"
import { MaterialsSection } from "@/components/materials-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { SocialFloatingLinks } from "@/components/social-floating-links"

function HomeContent() {
  return (
    <main className="min-h-screen -mt-12 lg:-mt-16">
      <HeroSection />
      <div data-floating-sentinel="hero-end" aria-hidden="true" className="h-1" />
      <FeaturedProducts />
      <CollectionStrip />
      <UmkmSection />
      <MaterialsSection />
      <NewsletterSection />
      <SocialFloatingLinks />
    </main>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-neutral-50" aria-busy="true" />}>
      <HomeContent />
    </Suspense>
  )
}

