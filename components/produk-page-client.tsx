"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ShoppingBag } from "lucide-react"

import { cn } from "@/lib/utils"

import type { LanguageCode } from "@/hooks/use-language"

import { ProductFilterControl } from "@/components/product-filter-control"

type Product = {
  id: string
  name: string
  price: string
  image: string
  categoryIds: ReadonlyArray<string>
}

type CategoryOption = {
  id: string
  label: string
  description?: string
}

type ProdukPageClientProps = {
  products: readonly Product[]
  categories: CategoryOption[]
  language: LanguageCode
  initialSearch: string
  initialCategory: string
}

const createImageIcon = (src: string) => {
  const Icon = ({ className = "" }: { className?: string }) => (
    <img src={src} alt="" aria-hidden="true" loading="lazy" className={`object-contain ${className}`} />
  )
  Icon.displayName = "EcommerceImageIcon"
  return Icon
}

const ShopeeIcon = createImageIcon("/images/kateg/shopee-seeklogo.png")
const TokopediaIcon = createImageIcon("/images/kateg/tokopedia-seeklogo.png")
const TikTokShopIcon = createImageIcon("/images/kateg/tiktokshop.png")

const ECOMMERCE_LINKS = [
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

const ITEMS_PER_PAGE = 6

const PRODUCT_COPY: Record<
  LanguageCode,
  {
    title: string
    description: string
    searchHeadingTemplate: string
    searchIntro: string
    searchEmpty: string
    emptyState: string
  }
> = {
  id: {
    title: "Produk Tas Gypsy",
    description: "Jelajahi koleksi tas gypsy kami. Gambar masih menggunakan aset template, silakan ganti sesuai kebutuhan.",
    searchHeadingTemplate: 'Hasil pencarian untuk "{term}"',
    searchIntro: "Berikut daftar produk yang sesuai dengan pencarianmu.",
    searchEmpty: "Kami tidak menemukan produk yang cocok dengan pencarianmu. Coba kata kunci lain.",
    emptyState: "Tidak ada produk yang ditampilkan.",
  },
  en: {
    title: "Gypsy Bag Collection",
    description: "Browse our curated gypsy bag line. Replace the placeholder images with your actual products.",
    searchHeadingTemplate: 'Search results for "{term}"',
    searchIntro: "Here are the products that match your search.",
    searchEmpty: "We couldn't find any products for that keyword. Try another term.",
    emptyState: "No products to display yet.",
  },
}

const FILTER_LABELS: Record<LanguageCode, { placeholder: string }> = {
  id: {
    placeholder: "Pilih kategori",
  },
  en: {
    placeholder: "Choose category",
  },
}

const MARKETPLACE_COPY: Record<LanguageCode, { title: string; button: string }> = {
  id: {
    title: "Tersedia di",
    button: "Lihat opsi marketplace",
  },
  en: {
    title: "Available on",
    button: "View marketplace options",
  },
}

export function ProdukPageClient({
  products,
  categories,
  language,
  initialSearch,
  initialCategory,
}: ProdukPageClientProps) {
  const copy = PRODUCT_COPY[language]
  const filterLabels = FILTER_LABELS[language]
  const marketplaceCopy = MARKETPLACE_COPY[language]

  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [currentPage, setCurrentPage] = useState(1)
  const [openProductId, setOpenProductId] = useState<string | null>(null)

  const query = initialSearch.trim().toLowerCase()
  const filteredByCategory = useMemo(() => {
    if (activeCategory === "all") {
      return products
    }

    return products.filter((product) => product.categoryIds.includes(activeCategory))
  }, [activeCategory, products])

  const filteredProducts = useMemo(() => {
    if (!query) {
      return filteredByCategory
    }

    return filteredByCategory.filter((product) => product.name.toLowerCase().includes(query))
  }, [filteredByCategory, query])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))

  useEffect(() => {
    setCurrentPage(1)
    setOpenProductId(null)
  }, [activeCategory])

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages))
  }, [totalPages])

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  const nothingFound = filteredProducts.length === 0
  const headingText = query ? copy.searchHeadingTemplate.replace("{term}", initialSearch) : copy.title
  const descriptionText = query ? (nothingFound ? copy.searchEmpty : copy.searchIntro) : copy.description

  const handleCategoryChange = useCallback((nextCategory: string) => {
    setActiveCategory(nextCategory)
    setCurrentPage(1)
  }, [])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    setOpenProductId(null)
  }

  useEffect(() => {
    if (!openProductId) {
      return
    }

    const handlePointer = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      if (!target?.closest("[data-marketplace-menu]")) {
        setOpenProductId(null)
      }
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenProductId(null)
      }
    }

    document.addEventListener("pointerdown", handlePointer)
    document.addEventListener("keydown", handleKey)

    return () => {
      document.removeEventListener("pointerdown", handlePointer)
      document.removeEventListener("keydown", handleKey)
    }
  }, [openProductId])

  return (
    <main className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-10 lg:py-14">
        <header className="mb-10 flex flex-col gap-6 lg:gap-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-semibold text-foreground text-balance lg:text-3xl">{headingText}</h1>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{descriptionText}</p>
            </div>
            <ProductFilterControl
              value={activeCategory}
              options={categories}
              onChange={handleCategoryChange}
              placeholder={filterLabels.placeholder}
              className="mt-1 lg:mt-0 lg:self-center"
            />
          </div>
        </header>

        {nothingFound ? (
          <div className="rounded-lg border border-dashed border-border bg-card/20 p-8 text-center text-muted-foreground">
            {copy.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {paginatedProducts.map((product) => (
              <article
                key={product.id}
                className="group rounded-lg border border-border bg-card transition-shadow hover:shadow-md"
              >
                <div className="aspect-square overflow-hidden rounded-t-lg bg-muted">
                  <img
                    src={product.image || "/placeholder.svg?height=600&width=600&query=product%20placeholder"}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-3 lg:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-medium text-foreground lg:text-base">{product.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-neutral-900">{product.price}</p>
                    </div>
                    <div className="relative flex items-center" data-marketplace-menu>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenProductId((current) => (current === product.id ? null : product.id))
                        }
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                          openProductId === product.id && "border-neutral-300 shadow-md",
                        )}
                        aria-expanded={openProductId === product.id}
                        aria-label={marketplaceCopy.button}
                      >
                        <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
                      </button>
                      <AnimatePresence>
                        {openProductId === product.id && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                            className="absolute right-0 top-full z-20 mt-3 flex flex-col gap-2 rounded-3xl bg-white/95 px-3 py-3 shadow-xl ring-1 ring-black/5 backdrop-blur after:absolute after:-top-2 after:right-8 after:h-4 after:w-4 after:rotate-45 after:rounded-sm after:bg-white/95 after:shadow-[0px_-3px_6px_-4px_rgba(15,23,42,0.25)]"
                          >
                            <span className="px-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                              {marketplaceCopy.title}
                            </span>
                            <div className="flex items-center gap-2">
                              {ECOMMERCE_LINKS.map((link, index) => (
                                <motion.a
                                  key={`${product.id}-${link.id}`}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={cn(
                                    "inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-50 shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900",
                                    link.className,
                                  )}
                                  aria-label={link.label}
                                  style={{ transitionDelay: `${index * 40}ms` }}
                                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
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
                </div>
              </article>
            ))}
          </div>
        )}

        {!nothingFound && totalPages > 1 && (
          <nav className="mt-8 flex justify-center gap-2" aria-label="Pagination produk">
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1
              const isActive = page === currentPage
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  className={cn(
                    "min-w-10 rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-neutral-900 text-white shadow-sm"
                      : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200",
                  )}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={`Halaman ${page}`}
                >
                  {page}
                </button>
              )
            })}
          </nav>
        )}
      </section>
    </main>
  )
}

