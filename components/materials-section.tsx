"use client"

import { useRef, useState } from "react"
import type { KeyboardEvent as ReactKeyboardEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"
import { cn } from "@/lib/utils"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

type MaterialDefinition = {
  id: string
  name: Record<LanguageCode, string>
  description: Record<LanguageCode, string>
  image: string
  backgroundImage: string
  tint: string
}

const materials: MaterialDefinition[] = [
  {
    id: "blackjet",
    name: { id: "Blackjet", en: "Blackjet" },
    description: {
      id: "Varian signature serba hitam dengan finishing matte. Gaya sleek, minimalis, dan selalu terlihat premium.",
      en: "Our signature all-black finish with a matte sheen—sleek, minimal, and instantly polished.",
    },
    image: "/images/kateg/blackjet1.png",
    backgroundImage: "/images/kateg/blackjet1.png",
    tint: "bg-neutral-900",
  },
  {
    id: "grey",
    name: { id: "Grey", en: "Grey" },
    description: {
      id: "Abu-abu netral yang mudah dipadukan untuk gaya kasual maupun semi-formal",
      en: "Neutral grey tones that mix effortlessly with casual or semi-formal looks.",
    },
    image: "/images/kateg/grey.png",
    backgroundImage: "/images/kateg/grey.png",
    tint: "bg-gray-200",
  },
  {
    id: "dark-brown",
    name: { id: "Dark Brown", en: "Dark Brown" },
    description: {
      id: "Nuansa cokelat kaya yang hangat dan timeless. Kombinasi klasik untuk tampilan berkelas sepanjang hari.",
      en: "Warm, rich brown that never goes out of style—perfect for refined looks all day long.",
    },
    image: "/images/kateg/darkbrown1.png",
    backgroundImage: "/images/kateg/darkbrown1.png",
    tint: "bg-amber-900",
  },
] as const

type MaterialId = (typeof materials)[number]["id"]
const DEFAULT_MATERIAL_ID: MaterialId = materials[0].id

const AnimatedText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  return (
    <span>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.03,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  )
}

export function MaterialsSection() {
  const language = useLanguage("id")
  const [activeMaterial, setActiveMaterial] = useState<MaterialId>(DEFAULT_MATERIAL_ID)

  const activeMaterialData = materials.find((m) => m.id === activeMaterial) || materials[0]
  const activeName = activeMaterialData.name[language]
  const activeDescription = activeMaterialData.description[language]

  const tabRefs = useRef<Record<MaterialId, HTMLButtonElement | null>>({} as Record<MaterialId, HTMLButtonElement | null>)
  const ids: MaterialId[] = materials.map((m) => m.id)

  const focusTab = (id: MaterialId) => {
    requestAnimationFrame(() => tabRefs.current[id]?.focus())
  }

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>, currentId: MaterialId) => {
    const currentIndex = ids.indexOf(currentId)
    let nextIndex = currentIndex
    if (e.key === "ArrowRight") {
      e.preventDefault()
      nextIndex = (currentIndex + 1) % ids.length
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      nextIndex = (currentIndex - 1 + ids.length) % ids.length
    } else if (e.key === "Home") {
      e.preventDefault()
      nextIndex = 0
    } else if (e.key === "End") {
      e.preventDefault()
      nextIndex = ids.length - 1
    }
    const nextId = ids[nextIndex]
    if (nextId !== currentId) {
      setActiveMaterial(nextId)
      focusTab(nextId)
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="materials">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMaterial}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <Image
              src={activeMaterialData.backgroundImage || "/placeholder.svg"}
              alt={`${activeName} interior scene`}
              fill
              sizes="100vw"
              className="object-cover"
              priority={activeMaterial === DEFAULT_MATERIAL_ID}
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="absolute top-[120px] left-0 right-0 z-10">
        <div className="container-custom text-white">
          <Reveal>
            <div id="materials-panel" role="tabpanel" aria-labelledby={`tab-${activeMaterial}`} aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeMaterial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="font-bold mb-6 text-5xl sm:text-6xl lg:text-7xl"
                >
                  <AnimatedText text={activeName} delay={0.2} />
                </motion.h2>
              </AnimatePresence>
              <p className="text-lg text-white/90 leading-relaxed max-w-2xl">{activeDescription}</p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-10 max-w-md hidden">
        <Reveal delay={0.3}>
          <blockquote className="pl-0 py-4">
            <p className="text-xl text-white leading-relaxed italic lg:text-base font-medium">
              {'"Kami percaya tas yang baik mengikuti gerak tubuh — menjadi teman perjalanan yang menyimpan cerita."'}
            </p>
            <footer className="mt-4 text-sm text-white/70">— KATACHI</footer>
          </blockquote>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10">
        <div className="container-custom">
          <Reveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3" role="tablist" aria-label="Pilih material">
              {materials.map((material) => (
                <motion.button
                  key={material.id}
                  id={`tab-${material.id}`}
                  role="tab"
                  aria-selected={activeMaterial === material.id}
                  aria-controls="materials-panel"
                  tabIndex={activeMaterial === material.id ? 0 : -1}
                  ref={(el) => {
                    tabRefs.current[material.id] = el
                  }}
                  className={cn(
                    "px-6 py-3 rounded-full font-medium transition-all duration-300 backdrop-blur-md",
                    activeMaterial === material.id
                      ? "bg-white text-neutral-900"
                      : "bg-white/20 text-white hover:bg-white/30",
                  )}
                  onClick={() => setActiveMaterial(material.id)}
                  onKeyDown={(e) => handleKeyDown(e, material.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {material.name[language]}
                </motion.button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
