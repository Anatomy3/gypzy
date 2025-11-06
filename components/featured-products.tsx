"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { QuickLookModal } from "./quick-look-modal"
import { Reveal } from "./reveal"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

type FeaturedProduct = {
  id: string
  name: string
  price: string
  image: string
  badge?: "New" | "Back in stock" | "Limited"
  materials: string[]
  swatches: { name: string; color: string }[]
  quickLookImages: string[]
  dimensions: string
}

const FEATURED_COPY: Record<
  LanguageCode,
  {
    title: string
    description: string
    cta: string
  }
> = {
  id: {
    title: "Produk Terlaris",
    description:
      "Rangkuman produk dengan penjualan tertinggi bulan ini—favorit pelanggan untuk aktivitas harian hingga perjalanan singkat.",
    cta: "Lihat semua produk",
  },
  en: {
    title: "Best Sellers",
    description:
      "A roundup of this month’s top-selling bags—customer favourites for daily errands and quick getaways.",
    cta: "View all products",
  },
}

const FEATURED_PRODUCTS: Record<LanguageCode, FeaturedProduct[]> = {
  id: [
    {
      id: "4",
      name: "Walker Rustic Slingbag",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/1.png",
      badge: "New",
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
      id: "7",
      name: "Slingbag Lurik Black",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/2.png",
      badge: "New",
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
      id: "8",
      name: "Slingbag Almond Etnik",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/3.png",
      badge: "Limited",
      materials: ["Kanvas cokelat", "Aksen motif etnik"],
      swatches: [
        { name: "Sage", color: "#9CAF88" },
        { name: "Forest", color: "#355E3B" },
        { name: "Cognac", color: "#9A6324" },
      ],
      quickLookImages: ["/images/tas-selempang-bahu-pria/3.png", "/kompartemen-laptop.jpg", "/detail-resleting.jpg"],
      dimensions: "P: 24cm x T: 25cm x L: 6cm",
    },
  ],
  en: [
    {
      id: "4",
      name: "Walker Rustic Slingbag",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/1.png",
      badge: "New",
      materials: ["Rustic canvas", "Dual zippers"],
      swatches: [
        { name: "Olive", color: "#556B2F" },
        { name: "Sage", color: "#9CAF88" },
        { name: "Tan", color: "#D2B48C" },
      ],
      quickLookImages: ["/images/tas-selempang-bahu-pria/1.png", "/detail-tas.jpg", "/kompartemen.jpg"],
      dimensions: "W: 24cm x H: 20cm x D: 6cm",
    },
    {
      id: "7",
      name: "Black Lurik Slingbag",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/2.png",
      badge: "New",
      materials: ["Lurik canvas", "Decorative ring"],
      swatches: [
        { name: "Terracotta", color: "#E2725B" },
        { name: "Burnt Orange", color: "#CC5500" },
        { name: "Cream", color: "#F5F5DC" },
      ],
      quickLookImages: ["/images/tas-selempang-bahu-pria/2.png", "/detail-bordir.jpg", "/tali-crossbody.jpg"],
      dimensions: "W: 23cm x H: 25cm x D: 5cm",
    },
    {
      id: "8",
      name: "Etnic Almond Slingbag",
      price: "Rp 85.000",
      image: "/images/tas-selempang-bahu-pria/3.png",
      badge: "Limited",
      materials: ["Brown canvas", "Ethnic woven accent"],
      swatches: [
        { name: "Sage", color: "#9CAF88" },
        { name: "Forest", color: "#355E3B" },
        { name: "Cognac", color: "#9A6324" },
      ],
      quickLookImages: ["/images/tas-selempang-bahu-pria/3.png", "/kompartemen-laptop.jpg", "/detail-resleting.jpg"],
      dimensions: "W: 24cm x H: 25cm x D: 6cm",
    },
  ],
}

export function FeaturedProducts() {
  const MotionLink = motion(Link)
  const language = useLanguage("id")
  const copy = FEATURED_COPY[language]
  const products = useMemo(() => FEATURED_PRODUCTS[language], [language])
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
    <section className="py-20 lg:py-32" id="featured-products">
      <div className="container-custom">
        <Reveal>
          <div className="text-left mb-16">
            <h2 className="text-4xl text-neutral-900 mb-4 lg:text-6xl">{copy.title}</h2>
            <p className="text-lg text-neutral-600 max-w-2xl">{copy.description}</p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-16"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3,
              },
            },
          }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  },
                },
              }}
            >
              <Reveal delay={index * 0.1}>
                <ProductCard product={product} onQuickLook={handleQuickLook} />
              </Reveal>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="container-custom mt-10 flex justify-center">
        <Reveal delay={0.2}>
          <MotionLink
            href="/produk"
            className="inline-flex items-center rounded-full border border-neutral-900 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.1 }}
          >
            {copy.cta}
          </MotionLink>
        </Reveal>
      </div>

      <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}
