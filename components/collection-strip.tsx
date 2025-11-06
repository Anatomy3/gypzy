"use client"

import { useCallback, useMemo, useState } from "react"
import { motion, useAnimationFrame, useMotionValue } from "framer-motion"
import Image from "next/image"

import { Reveal } from "./reveal"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

type CollectionCopy = {
  name: string
  description?: string
  count?: string
  tag?: string
}

type CollectionDefinition = {
  id: string
  variant: "category" | "color"
  image?: string
  objectPosition?: string
  copy: Record<LanguageCode, CollectionCopy>
}

type SectionCopy = {
  title: string
  subtitle: string
  marqueeHint: string
}

const COLOR_COLLECTIONS: CollectionDefinition[] = [
  {
    id: "warna-cream",
    image: "/images/tas-selempang-bahu-pria/imagse.png",
    variant: "color",
    copy: {
      id: {
        name: "Cream",
        description: "Temukan tas pilihan dengan nuansa cream yang paling dicari pelanggan.",
        tag: "Varian Warna",
      },
      en: {
        name: "Cream",
        description: "Discover our cream-toned bestsellers—subtle, versatile, and loved by customers.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-dark-brown",
    image: "/images/tas-selempang-bahu-pria/Dark%20Brown.png",
    variant: "color",
    copy: {
      id: {
        name: "Dark Brown",
        description: "Pilihan tas bernuansa dark brown untuk gaya klasik.",
        tag: "Varian Warna",
      },
      en: {
        name: "Dark Brown",
        description: "Rich dark brown bags for a timeless, polished look.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-blackjet",
    image: "/images/tas-selempang-bahu-pria/Blackjet.png",
    variant: "color",
    copy: {
      id: {
        name: "Blackjet",
        description: "Tas hitam elegan untuk tampilan profesional.",
        tag: "Varian Warna",
      },
      en: {
        name: "Blackjet",
        description: "All-black, matte-finish bags that look sharp for any agenda.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-almond",
    image: "/images/tas-selempang-bahu-pria/Almond.png",
    variant: "color",
    copy: {
      id: {
        name: "Almond",
        description: "Koleksi tas dengan nuansa almond yang hangat.",
        tag: "Varian Warna",
      },
      en: {
        name: "Almond",
        description: "Warm almond tones for a relaxed, earthy palette.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-cairo",
    image: "/images/tas-selempang-bahu-pria/Cairo.png",
    variant: "color",
    copy: {
      id: {
        name: "Cairo",
        description: "Tas dengan nuansa earthy khas warna cairo.",
        tag: "Varian Warna",
      },
      en: {
        name: "Cairo",
        description: "Earthy Cairo tones inspired by sun-drenched landscapes.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-butter",
    image: "/images/tas-selempang-bahu-pria/Butter.png",
    variant: "color",
    copy: {
      id: {
        name: "Butter",
        description: "Pilihan tas dengan warna butter yang lembut.",
        tag: "Varian Warna",
      },
      en: {
        name: "Butter",
        description: "Soft butter hues for a delicate, airy feel.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-navy",
    image: "/images/tas-selempang-bahu-pria/Navi.png",
    variant: "color",
    copy: {
      id: {
        name: "Navy",
        description: "Tas bernuansa navy untuk tampilan kasual premium.",
        tag: "Varian Warna",
      },
      en: {
        name: "Navy",
        description: "Navy-toned bags that deliver a premium casual look.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-rodeo",
    image: "/images/tas-selempang-bahu-pria/Rodeo.png",
    variant: "color",
    copy: {
      id: {
        name: "Rodeo",
        description: "Varian warna rodeo yang berkarakter.",
        tag: "Varian Warna",
      },
      en: {
        name: "Rodeo",
        description: "Bold rodeo shades that stand out effortlessly.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-redwine",
    image: "/images/tas-selempang-bahu-pria/Redwine.png",
    variant: "color",
    copy: {
      id: {
        name: "Redwine",
        description: "Tas dengan nuansa redwine yang berani.",
        tag: "Varian Warna",
      },
      en: {
        name: "Redwine",
        description: "Deep redwine accents for statement-making outings.",
        tag: "Colour Variant",
      },
    },
  },
  {
    id: "warna-army",
    image: "/images/tas-selempang-bahu-pria/Hijau%20Tua.png",
    variant: "color",
    copy: {
      id: {
        name: "Army",
        description: "Tas bernuansa army untuk gaya utilitarian.",
        tag: "Varian Warna",
      },
      en: {
        name: "Army",
        description: "Utility-inspired army tones built for daily adventures.",
        tag: "Colour Variant",
      },
    },
  },
]

const BASE_COLLECTIONS: CollectionDefinition[] = [
  {
    id: "semua-produk",
    variant: "category",
    copy: {
      id: { name: "Semua Produk", count: "Semua item" },
      en: { name: "All Products", count: "All items" },
    },
  },
  {
    id: "tas-selempang-bahu-pria",
    image: "/images/tas-selempang-bahu-pria/IMG_5849.JPG",
    objectPosition: "center 90%",
    variant: "category",
    copy: {
      id: { name: "Tas Selempang & Bahu Pria", count: "7 model" },
      en: { name: "Men's Sling & Shoulder Bags", count: "7 styles" },
    },
  },
  {
    id: "tas-selempang-bahu-wanita",
    image: "/images/tas-selempang-bahu-pria/IMG_5637.JPG",
    objectPosition: "center 80%",
    variant: "category",
    copy: {
      id: { name: "Tas Selempang & Bahu Wanita", count: "6 model" },
      en: { name: "Women's Sling & Shoulder Bags", count: "6 styles" },
    },
  },
]

const CARD_WIDTH = 320
const CARD_GAP = 32
const AUTO_SPEED = 80

const SECTION_COPY: Record<LanguageCode, SectionCopy> = {
  id: {
    title: "Kategori",
    subtitle: "Jelajahi kategori tas kurasi kami - perpaduan estetika bohemian dan kegunaan harian.",
    marqueeHint: "← Kategori berputar otomatis dari kanan ke kiri — seret untuk jelajah manual kapan saja.",
  },
  en: {
    title: "Collections",
    subtitle: "Browse our curated bag categories—where bohemian aesthetics meet everyday function.",
    marqueeHint: "← Cards rotate from right to left automatically — drag to explore at your own pace.",
  },
}

export function CollectionStrip() {
  const language = useLanguage("id")
  const sectionCopy = SECTION_COPY[language]

  const collections = useMemo(() => {
    const allCollections = [...BASE_COLLECTIONS, ...COLOR_COLLECTIONS]
    return allCollections.map((collection) => {
      const localized = collection.copy[language]
      return {
        ...collection,
        name: localized.name,
        description: localized.description,
        count: localized.count,
        tag: localized.tag,
      }
    })
  }, [language])

  const marqueeCollections = useMemo(() => [...collections, ...collections], [collections])
  const scrollDistance = useMemo(
    () => collections.length * (CARD_WIDTH + CARD_GAP) - CARD_GAP,
    [collections.length],
  )

  const [isDragging, setIsDragging] = useState(false)
  const x = useMotionValue(0)

  const normalizeOffset = useCallback(
    (value: number) => {
      if (scrollDistance <= 0) {
        return 0
      }

      let result = value
      while (result <= -scrollDistance) {
        result += scrollDistance
      }

      while (result > 0) {
        result -= scrollDistance
      }

      return result
    },
    [scrollDistance],
  )

  const handleDragStart = () => setIsDragging(true)
  const handleDragEnd = () => setIsDragging(false)

  const dragConstraints = {
    left: -scrollDistance,
    right: 0,
  }

  useAnimationFrame((_, delta) => {
    if (!isDragging && scrollDistance > 0) {
      const distance = (delta / 1000) * AUTO_SPEED
      x.set(normalizeOffset(x.get() - distance))
    }
  })

  return (
    <section className="relative overflow-hidden bg-neutral-50 py-20 lg:py-24">
      <div className="container-custom mb-12 text-center">
        <Reveal>
          <div className="text-center">
            <h2 className="mb-4 text-6xl font-normal text-neutral-900">{sectionCopy.title}</h2>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600">{sectionCopy.subtitle}</p>
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden">
            <motion.div
              className="flex w-max gap-8 px-6 will-change-transform"
              style={{ x }}
              drag="x"
              dragConstraints={dragConstraints}
              dragElastic={0.05}
              dragMomentum={false}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              {marqueeCollections.map((collection, index) => {
                const isColorCard = collection.variant === "color"
                const isGridCard = collection.id === "semua-produk"
                const isDuplicated = index >= collections.length

                return (
                  <motion.div
                    key={`${collection.id}-${index}`}
                    className="group w-80 flex-shrink-0 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                    aria-hidden={isDuplicated}
                  >
                    <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-2xl">
                      {isColorCard ? (
                        <>
                          <Image
                            src={collection.image || "/placeholder.svg"}
                            alt={collection.name}
                            fill
                            className="object-cover"
                            sizes="320px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
                          <div className="relative flex h-full w-full flex-col justify-between rounded-2xl p-6 text-white">
                            <div className="space-y-2">
                              {collection.tag ? (
                                <p className="text-xs uppercase tracking-[0.35em] text-white/80">{collection.tag}</p>
                              ) : null}
                              <h3 className="text-2xl font-semibold drop-shadow lg:text-3xl">{collection.name}</h3>
                            </div>
                            {collection.description ? (
                              <p className="text-sm text-white/85">{collection.description}</p>
                            ) : null}
                          </div>
                        </>
                      ) : isGridCard ? (
                        <>
                          <div className="relative h-full w-full">
                            <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-[2px] bg-neutral-200/60">
                              {[
                                "/images/tas-selempang-bahu-pria/imagse.png",
                                "/images/tas-selempang-bahu-pria/Dark%20Brown.png",
                                "/images/tas-selempang-bahu-pria/Blackjet.png",
                                "/images/tas-selempang-bahu-pria/Almond.png",
                                "/images/tas-selempang-bahu-pria/Cairo.png",
                                "/images/tas-selempang-bahu-pria/Redwine.png",
                              ].map((imgSrc, imageIndex) => (
                                <div key={imgSrc} className="relative">
                                  <Image
                                    src={imgSrc}
                                    alt={`${collection.name} ${imageIndex + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="120px"
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="absolute inset-0 bg-black/20 transition-all duration-300 group-hover:bg-black/30" />
                          </div>

                          <div className="absolute inset-0 flex items-center justify-center p-4">
                            <motion.div
                              className="text-center"
                              initial={{ opacity: 0.9 }}
                              whileHover={{ opacity: 1, scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="inline-block rounded-xl bg-black/40 px-4 py-3 backdrop-blur-sm">
                                <h3 className="mb-1 text-2xl font-bold tracking-wider text-white drop-shadow-md lg:text-3xl">
                                  {collection.name}
                                </h3>
                                {collection.count ? (
                                  <p className="text-xs text-white/90 lg:text-sm">{collection.count}</p>
                                ) : null}
                              </div>
                            </motion.div>
                          </div>
                        </>
                      ) : (
                        <>
                          <motion.div
                            className="relative h-full w-full"
                            whileHover={{ filter: "blur(1px)" }}
                            transition={{ duration: 0.3 }}
                          >
                            <Image
                              src={collection.image || "/placeholder.svg"}
                              alt={collection.name}
                              fill
                              className="object-cover"
                              style={collection.objectPosition ? { objectPosition: collection.objectPosition } : undefined}
                              sizes="320px"
                            />
                            <div className="absolute inset-0 bg-black/20 transition-all duration-300 group-hover:bg-black/30" />
                          </motion.div>

                          <div className="absolute inset-0 flex items-center justify-center p-4">
                            <motion.div
                              className="text-center"
                              initial={{ opacity: 0.9 }}
                              whileHover={{ opacity: 1, scale: 1.05 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="inline-block rounded-xl bg-black/40 px-4 py-3 backdrop-blur-sm">
                                <h3 className="mb-1 text-2xl font-bold tracking-wider text-white drop-shadow-md lg:text-3xl">
                                  {collection.name}
                                </h3>
                                {collection.count ? (
                                  <p className="text-xs text-white/90 lg:text-sm">{collection.count}</p>
                                ) : null}
                              </div>
                            </motion.div>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </Reveal>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-neutral-500">{sectionCopy.marqueeHint}</p>
      </div>
    </section>
  )
}
