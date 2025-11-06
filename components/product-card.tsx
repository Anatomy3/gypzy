"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import { ShoppingBag } from "lucide-react"

import { cn } from "@/lib/utils"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

const createImageIcon = (src: string) => {
  const Icon = ({ className = "" }: { className?: string }) => (
    <img src={src} alt="" aria-hidden="true" loading="lazy" className={`object-contain ${className}`} />
  )
  Icon.displayName = "MarketplaceIcon"
  return Icon
}

const ShopeeIcon = createImageIcon("/images/kateg/shopee-seeklogo.png")
const TokopediaIcon = createImageIcon("/images/kateg/tokopedia-seeklogo.png")
const TikTokShopIcon = createImageIcon("/images/kateg/tiktokshop.png")

const MARKETPLACE_LINKS = [
  {
    id: "shopee",
    href: "https://www.shopee.co.id/gypzy_ina?uls_trackid=543me0bf002f&utm_content=3ymUCkuyCP4ToaGgCfvDxj82zSmm",
    icon: ShopeeIcon,
    label: "Shopee",
    className: "bg-[#f8462f]/10 hover:bg-[#f8462f]/15",
  },
  {
    id: "tokopedia",
    href: "https://www.tokopedia.com/gypzy-ina",
    icon: TokopediaIcon,
    label: "Tokopedia",
    className: "bg-[#00aa5b]/10 hover:bg-[#00aa5b]/15",
  },
  {
    id: "tiktok-shop",
    href: "https://vt.tiktok.com/ZSySppWgJ/?page=Mall",
    icon: TikTokShopIcon,
    label: "TikTok Shop",
    className: "bg-[#161823]/10 hover:bg-[#161823]/15",
  },
] as const

const MARKETPLACE_COPY: Record<LanguageCode, { button: string; title: string }> = {
  id: {
    button: "Buka tautan marketplace",
    title: "Beli di",
  },
  en: {
    button: "Open marketplace links",
    title: "Shop on",
  },
}

interface ProductCardProps {
  product: {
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
  onQuickLook: (product: any) => void
}

export function ProductCard({ product, onQuickLook }: ProductCardProps) {
  const language = useLanguage("id")
  const marketplaceCopy = MARKETPLACE_COPY[language]
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handlePointer = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      if (!target?.closest(`[data-featured-marketplace="${product.id}"]`)) {
        setIsMenuOpen(false)
      }
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("pointerdown", handlePointer)
    document.addEventListener("keydown", handleKey)

    return () => {
      document.removeEventListener("pointerdown", handlePointer)
      document.removeEventListener("keydown", handleKey)
    }
  }, [isMenuOpen, product.id])

  return (
    <motion.div
      className="group relative bg-white overflow-hidden"
      style={{
        borderRadius: "24px",
        boxShadow: "rgba(0, 0, 0, 0.1) 0px 10px 50px",
      }}
      layout
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-20">
          <span
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-full backdrop-blur-sm",
              product.badge === "New" && "bg-green-500/90 text-white",
              product.badge === "Back in stock" && "bg-blue-500/90 text-white",
              product.badge === "Limited" && "bg-amber-500/90 text-white",
            )}
          >
            {product.badge}
          </span>
        </div>
      )}

      {/* Product Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "25/36" }}>
        <div className="relative w-full h-full">
          <motion.div
            className="w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </div>
      </div>

      {/* Product Info */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div
          className="absolute inset-0 backdrop-blur-sm"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-md"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-lg"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4" data-featured-marketplace={product.id}>
            <h3 className="text-lg font-semibold text-white mb-1 drop-shadow-sm">{product.name}</h3>
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/60 bg-white/90 text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  isMenuOpen && "bg-white",
                )}
                aria-expanded={isMenuOpen}
                aria-label={marketplaceCopy.button}
              >
                <ShoppingBag className="h-[19px] w-[19px]" aria-hidden="true" />
              </button>
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.94 }}
                    transition={{ duration: 0.18, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute right-0 top-full z-30 mt-3 flex w-max flex-col gap-2 rounded-3xl bg-white/95 px-3 py-3 text-neutral-900 shadow-xl ring-1 ring-black/5 backdrop-blur after:absolute after:-top-2 after:right-6 after:h-4 after:w-4 after:rotate-45 after:rounded-sm after:bg-white/95 after:shadow-[0px_-3px_6px_-4px_rgba(15,23,42,0.25)]"
                  >
                    <span className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                      {marketplaceCopy.title}
                    </span>
                    <div className="flex items-center gap-2">
                      {MARKETPLACE_LINKS.map((link, index) => (
                        <motion.a
                          key={`${product.id}-${link.id}`}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className={cn(
                            "inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-100 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                            link.className,
                          )}
                          aria-label={link.label}
                          initial={{ opacity: 0, y: 6, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ delay: index * 0.04 }}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                        >
                          <link.icon className="h-6 w-6" aria-hidden="true" />
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-sm text-white/90 drop-shadow-sm">{product.materials.join(", ")}</p>
            <span className="mt-2 inline-block text-xl font-bold text-white drop-shadow-sm">{product.price}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
