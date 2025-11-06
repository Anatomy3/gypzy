"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"

const INSTAGRAM_IMAGES = [
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760244486_3741524397023907948_76950286016.webp",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760333562_3742271617608293039_76950286016.webp",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760336293_3742294528306046591_76950286016.webp",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760470963_3743424223705726359_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760470977_3743424334099783800_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760470988_3743424431005007091_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509542_3743747842579210229_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509556_3743747961236056993_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509563_3743748016256913754_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509773_3743749777923352421_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509783_3743749869745051290_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1760509857_3743750487020767079_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761496900_3752030404842026783_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761496908_3752030467228041240_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761496917_3752030545292487445_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761545669_3752439507657531934_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761546141_3752443462877807795_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761546141_3752443462894583276_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761546162_3752443645028011043_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761924113_3755614129118946730_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761924450_3755616951633872212_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/gipzyreseller_ina_1761924685_3755618925339092423_76950286016.jpg",
  "/images/Galery/gipzyreseller_ina/IMG_5857.JPG",
  "/images/Galery/gipzyreseller_ina/IMG_5633.JPG",
] as const

export default function GaleriPage() {
  const orderedImages = useMemo(() => [...INSTAGRAM_IMAGES].reverse(), [])
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(() => Math.min(12, orderedImages.length))
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!selectedImage || typeof document === "undefined") {
      return
    }

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null)
      }
    }

    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedImage])

  const closeViewer = () => setSelectedImage(null)

  useEffect(() => {
    if (visibleCount >= orderedImages.length || !loadMoreRef.current) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + 12, orderedImages.length))
        }
      },
      { rootMargin: "200px" },
    )

    observer.observe(loadMoreRef.current)
    return () => observer.disconnect()
  }, [visibleCount, orderedImages.length])

  return (
    <main className="bg-white pb-12 pt-4 sm:pt-8">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6">
        <section className="grid grid-cols-3 gap-1">
          {orderedImages.slice(0, visibleCount).map((src, index) => {
            const isFeaturedPortrait = src.endsWith("IMG_5857.JPG")

            return (
              <motion.button
                type="button"
                key={src}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: index * 0.02, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                onClick={() => setSelectedImage(src)}
              >
                <div className="relative aspect-[4/5] w-full bg-neutral-200">
                  <Image
                    src={src}
                    alt={`Gipzy Instagram post ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                    style={isFeaturedPortrait ? { objectPosition: "center 70%" } : undefined}
                    loading={index < 3 ? "eager" : "lazy"}
                    quality={index < 6 ? 70 : 60}
                    priority={index === 0}
                  />
                </div>
              </motion.button>
            )
          })}
        </section>
        <div ref={loadMoreRef} aria-hidden="true" />
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            key="gallery-viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            aria-modal="true"
            role="dialog"
            onClick={closeViewer}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative w-full max-w-4xl mx-auto"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeViewer}
                className="absolute -right-3 -top-3 z-10 rounded-full bg-black/70 p-2 text-white shadow-lg transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                aria-label="Tutup gambar"
              >
                <X className="h-5 w-5" />
              </button>
              <div
                className="relative w-full overflow-hidden rounded-3xl bg-black"
                style={{ aspectRatio: "4 / 5", maxHeight: "85vh", maxWidth: "min(90vw, 560px)", margin: "0 auto" }}
              >
                <Image
                  src={selectedImage}
                  alt={selectedImage.split("/").pop() ?? "Gipzy gallery"}
                  fill
                  sizes="100vw"
                  className="rounded-3xl object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
