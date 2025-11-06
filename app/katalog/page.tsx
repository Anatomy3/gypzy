"use client"

import { Suspense, useState } from "react"
import { motion } from "framer-motion"
import { ProductCard } from "@/components/product-card"
import { QuickLookModal } from "@/components/quick-look-modal"
import { Reveal } from "@/components/reveal"

const catalogProducts = [
  {
    id: "g1",
    name: "Walker Rustic Slingbag",
    price: "Rp 75.499",
    image: "/images/tas-selempang-bahu-pria/1.png",
    badge: "New" as const,
    materials: ["Kanvas rustic", "Resleting ganda"],
    swatches: [
      { name: "Olive", color: "#556B2F" },
      { name: "Sage", color: "#9CAF88" },
      { name: "Tan", color: "#D2B48C" },
    ],
    quickLookImages: ["/images/tas-selempang-bahu-pria/1.png", "/detail-tas.jpg", "/kompartemen.jpg"],
    dimensions: "P: 24cm x T: 20cm x L: 6cm",
  },
  {
    id: "g2",
    name: "Slingbag Lurik Black",
    price: "Rp 65.900",
    image: "/images/tas-selempang-bahu-pria/2.png",
    badge: "New" as const,
    materials: ["Kanvas lurik", "Ring dekoratif"],
    swatches: [
      { name: "Terracotta", color: "#E2725B" },
      { name: "Burnt Orange", color: "#CC5500" },
      { name: "Cream", color: "#F5F5DC" },
    ],
    quickLookImages: ["/images/tas-selempang-bahu-pria/2.png", "/detail-bordir.jpg", "/tali-crossbody.jpg"],
    dimensions: "P: 23cm x T: 25cm x L: 5cm",
  },
  {
    id: "g3",
    name: "Slingbag Almond Etnik",
    price: "Rp 65.900",
    image: "/images/tas-selempang-bahu-pria/3.png",
    badge: "Limited" as const,
    materials: ["Kanvas cokelat", "Aksen motif etnik"],
    swatches: [
      { name: "Sage", color: "#9CAF88" },
      { name: "Forest", color: "#355E3B" },
      { name: "Cognac", color: "#9A6324" },
    ],
    quickLookImages: ["/images/tas-selempang-bahu-pria/3.png", "/kompartemen-laptop.jpg", "/detail-resleting.jpg"],
    dimensions: "P: 24cm x T: 25cm x L: 6cm",
  },
  {
    id: "g4",
    name: "Nomad Fringe Satchel",
    price: "Rp 1.180.000",
    image: "/minimalist-walnut-dining-table.png",
    badge: "Back in stock" as const,
    materials: ["Kanvas", "Fringe Detail"],
    swatches: [
      { name: "Walnut", color: "#6B4423" },
      { name: "Sand", color: "#C2B280" },
      { name: "Charcoal", color: "#36454F" },
    ],
    quickLookImages: ["/minimalist-walnut-dining-table.png", "/detail-tas.jpg", "/kompartemen.jpg"],
    dimensions: "P: 30cm Ã— T: 22cm Ã— L: 9cm",
  },
  {
    id: "g5",
    name: "Bohemian Daypack",
    price: "Rp 1.650.000",
    image: "/modern-oak-lounge-chair.png",
    badge: "Limited" as const,
    materials: ["Kanvas Tebal", "Anyaman"],
    swatches: [
      { name: "Oak", color: "#C1A275" },
      { name: "Sage", color: "#9CAF88" },
      { name: "Night", color: "#1F2937" },
    ],
    quickLookImages: ["/modern-oak-lounge-chair.png", "/detail-bordir.jpg", "/kompartemen.jpg"],
    dimensions: "P: 28cm Ã— T: 38cm Ã— L: 12cm",
  },
  {
    id: "g6",
    name: "Traveler Crossbody",
    price: "Rp 1.090.000",
    image: "/minimalist-wooden-dining-table.png",
    badge: "Back in stock" as const,
    materials: ["Kanvas", "Aksen Kulit"],
    swatches: [
      { name: "Tan", color: "#D2B48C" },
      { name: "Cognac", color: "#9A6324" },
      { name: "Slate", color: "#708090" },
    ],
    quickLookImages: ["/minimalist-wooden-dining-table.png", "/detail-resleting.jpg", "/kompartemen.jpg"],
    dimensions: "P: 25cm Ã— T: 17cm Ã— L: 7cm",
  },
]

function KatalogContent() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuickLook = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <main className="min-h-screen">
      <section className="pt-24 lg:pt-28 pb-12 lg:pb-16">
        <div className="container-custom">
          <Reveal>
            <div className="mb-10">
              <h1 className="text-3xl lg:text-5xl text-neutral-900">Katalog Tas Gypsy</h1>
              <p className="mt-3 text-neutral-600 max-w-2xl">
                Jelajahi koleksi tas gypsy dengan detail bordir, anyaman, serta aksen kulit. Semua foto saat ini
                hanyalah placeholder dari template—silakan ganti dengan foto produk Anda.
              </p>
            </div>
          </Reveal>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {catalogProducts.map((product, index) => (
              <motion.div
                key={product.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <Reveal delay={index * 0.08}>
                  <ProductCard product={product} onQuickLook={handleQuickLook} />
                </Reveal>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
      </section>
    </main>
  )
}

export default function KatalogPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-neutral-50" aria-busy="true" />}>
      <KatalogContent />
    </Suspense>
  )
}

