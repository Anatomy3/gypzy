"use client"

import { useState, useEffect, useRef } from "react"
import type { FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { Search as SearchIcon, Menu, X, ChevronDown } from "lucide-react"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/produk", key: "products" },
  { href: "/kontak", key: "contact" },
  { href: "/galeri", key: "gallery" },
] as const

const NAV_LABELS: Record<LanguageCode, Record<(typeof NAV_ITEMS)[number]["key"], string>> = {
  id: {
    home: "Beranda",
    products: "Produk",
    contact: "Kontak & Tim",
    gallery: "Galeri",
  },
  en: {
    home: "Home",
    products: "Products",
    contact: "Contact & Team",
    gallery: "Gallery",
  },
}

const NAV_ARIA_LABELS: Record<LanguageCode, Record<(typeof NAV_ITEMS)[number]["key"], string>> = {
  id: {
    home: "Beranda",
    products: "Halaman Produk",
    contact: "Halaman kontak dan tim",
    gallery: "Halaman galeri",
  },
  en: {
    home: "Home",
    products: "Products page",
    contact: "Contact and team page",
    gallery: "Gallery page",
  },
}

const SEARCH_PLACEHOLDER: Record<LanguageCode, string> = {
  id: "Cari tas...",
  en: "Search bags...",
}

const SEARCH_ARIA_LABEL: Record<LanguageCode, string> = {
  id: "Pencarian produk",
  en: "Search products",
}

const SEARCH_SUBMIT_LABEL: Record<LanguageCode, string> = {
  id: "Mulai pencarian",
  en: "Submit search",
}

const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  id: "IND",
  en: "ENG",
}

const NAV_HASH_REDIRECTS: Record<string, string> = {
  "/kontak": "#contact",
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const resolvedLanguage = useLanguage("id")
  const [language, setLanguage] = useState<LanguageCode>(resolvedLanguage)
  const [currentHash, setCurrentHash] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [isMobileLanguageOpen, setIsMobileLanguageOpen] = useState(false)
  const [hasAnimatedHeader, setHasAnimatedHeader] = useState(false)
  const [underlineStyle, setUnderlineStyle] = useState({ width: "0px", translateX: "0px" })
  const mobileLanguageRef = useRef<HTMLDivElement | null>(null)
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null)
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("preferredLanguage", language)
    }
  }, [language])

  useEffect(() => {
    setLanguage((prev) => (prev === resolvedLanguage ? prev : resolvedLanguage))
  }, [resolvedLanguage])

  useEffect(() => {
    setHasAnimatedHeader(true)
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const updateHash = () => {
      setCurrentHash(window.location.hash)
    }

    updateHash()
    window.addEventListener("hashchange", updateHash)
    return () => window.removeEventListener("hashchange", updateHash)
  }, [])

  useEffect(() => {
    if (typeof document === "undefined") {
      return
    }

    const { body } = document

    if (isMobileMenuOpen) {
      body.classList.add("overflow-hidden")
    } else {
      body.classList.remove("overflow-hidden")
    }

    return () => body.classList.remove("overflow-hidden")
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsMobileSearchOpen(false)
      setIsMobileLanguageOpen(false)
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (!isMobileLanguageOpen) {
      return
    }

    const handleClick = (event: MouseEvent) => {
      if (mobileLanguageRef.current && !mobileLanguageRef.current.contains(event.target as Node)) {
        setIsMobileLanguageOpen(false)
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [isMobileLanguageOpen, mobileLanguageRef])

  useEffect(() => {
    if (isMobileSearchOpen) {
      mobileSearchInputRef.current?.focus()
    }
  }, [isMobileSearchOpen])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsMobileSearchOpen(false)
    setIsMobileLanguageOpen(false)
  }, [pathname])

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentHash(window.location.hash)
    }
  }, [pathname])

  const toggleMobileSearch = () => {
    setIsMobileMenuOpen(false)
    setIsMobileLanguageOpen(false)
    setIsMobileSearchOpen((prev) => !prev)
  }

  const toggleMobileLanguage = () => {
    setIsMobileMenuOpen(false)
    setIsMobileSearchOpen(false)
    setIsMobileLanguageOpen((prev) => !prev)
  }

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = searchTerm.trim()

    if (!trimmed) {
      return
    }

    const params = new URLSearchParams({ search: trimmed })
    if (language === "en") {
      params.set("lang", "en")
    }

    router.push(`/produk?${params.toString()}`)
    setSearchTerm("")
  }

  const handleLanguageChange = (nextLanguage: LanguageCode) => {
    if (nextLanguage === language) {
      return
    }

    setLanguage(nextLanguage)
    setIsMobileLanguageOpen(false)

    if (typeof window !== "undefined") {
      const currentUrl = new URL(window.location.href)

      if (nextLanguage === "en") {
        currentUrl.searchParams.set("lang", "en")
      } else {
        currentUrl.searchParams.delete("lang")
      }

      const relativeUrl = `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`
      router.push(relativeUrl)
    }
  }

  useEffect(() => {
    const updateUnderline = () => {
      const element = activeLinkRef.current
      if (element) {
        const { offsetWidth, offsetLeft } = element
        setUnderlineStyle((prev) => {
          const next = {
            width: `${offsetWidth}px`,
            translateX: `${offsetLeft}px`,
          }
          return prev.width === next.width && prev.translateX === next.translateX ? prev : next
        })
      } else {
        setUnderlineStyle((prev) =>
          prev.width === "0px" && prev.translateX === "0px" ? prev : { width: "0px", translateX: "0px" },
        )
      }
    }

    updateUnderline()
    window.addEventListener("resize", updateUnderline)
    return () => window.removeEventListener("resize", updateUnderline)
  }, [pathname, currentHash, language])

  const navAriaLabel = language === "en" ? "Main navigation" : "Navigasi utama"
  const logoAriaLabel = language === "en" ? "GIPZY Reseller home" : "Beranda GIPZY Reseller"

  return (
    <>
      <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "backdrop-blur-xl",
        isScrolled ? "bg-white/90 border-b border-neutral-200/70 shadow-sm" : "bg-white/80 border-transparent",
      )}
      initial={hasAnimatedHeader ? undefined : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <div className="mx-auto flex w-full max-w-[1320px] px-4 sm:px-6">
        <div className="relative grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center h-12 lg:h-16">
          {/* Left: navigation / mobile menu */}
          <div className="flex items-center justify-start md:gap-4 lg:gap-6">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className={cn(
                "inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-neutral-900 transition",
                "-ml-4 sm:-ml-6 md:ml-0",
                "hover:bg-neutral-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300",
                isMobileMenuOpen && "bg-neutral-900/5",
              )}
              aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <nav className="hidden md:flex items-center gap-2 lg:gap-4" aria-label={navAriaLabel}>
              <div className="relative flex items-center gap-2 lg:gap-4">
                <div
                  className="pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-neutral-900 transition-all duration-300"
                  style={{
                    width: underlineStyle.width,
                    transform: `translateX(${underlineStyle.translateX})`,
                  }}
                />
                {NAV_ITEMS.map((item) => {
                  const rawHash = item.href.includes("#") ? item.href.slice(item.href.indexOf("#")) : ""
                  const resolvedHash = rawHash || NAV_HASH_REDIRECTS[item.href] || ""
                  const isAnchorLink = resolvedHash.length > 0
                  let isActive = false

                  if (isAnchorLink) {
                    if (resolvedHash === "#hero") {
                      isActive = pathname === "/" && (currentHash === "" || currentHash === "#hero")
                    } else {
                      isActive = pathname === "/" && currentHash === resolvedHash
                    }
                  } else if (item.href === "/") {
                    isActive = pathname === "/"
                  } else {
                    isActive = pathname.startsWith(item.href)
                  }

                  const label = NAV_LABELS[language][item.key]
                  const ariaLabel = NAV_ARIA_LABELS[language][item.key]

                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={() => {
                        if (isAnchorLink) {
                          setCurrentHash(resolvedHash === "#hero" ? "" : resolvedHash)
                        } else {
                          setCurrentHash("")
                        }
                      }}
                      ref={(el) => {
                        if (isActive && el) {
                          activeLinkRef.current = el
                        }
                      }}
                      className={cn(
                        "px-2 py-1 text-sm lg:text-base transition-colors",
                        isActive ? "text-neutral-900" : "text-neutral-800 hover:text-neutral-900",
                      )}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={ariaLabel}
                    >
                      {label}
                    </Link>
                  )
                })}
              </div>
            </nav>
          </div>

          {/* Center: Logo stays centered */}
          <div className="flex items-center justify-center">
            <motion.div className="flex-shrink-0" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Link
                href="/"
                className={cn("block transition-opacity", "hover:opacity-80")}
                aria-label={logoAriaLabel}
              >
                <Image
                  src="/images/gipzy-logo.png"
                  alt="GIPZY Reseller logo"
                  width={160}
                  height={40}
                  className="h-8 w-auto lg:h-9 object-contain"
                  priority
                />
              </Link>
            </motion.div>
          </div>

          {/* Right: Search and language switcher */}
          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2 lg:gap-3 pr-2 sm:pr-3">
            <div className="relative md:hidden" ref={mobileLanguageRef}>
              <button
                type="button"
                onClick={toggleMobileLanguage}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg pl-3 pr-2 py-2 text-sm font-medium text-neutral-900 transition",
                  "hover:bg-neutral-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300",
                  isMobileLanguageOpen && "bg-neutral-900/5",
                )}
                aria-haspopup="listbox"
                aria-expanded={isMobileLanguageOpen}
              >
                {LANGUAGE_LABELS[language]}
                <ChevronDown className={cn("h-4 w-4 transition-transform", isMobileLanguageOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {isMobileLanguageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-28 rounded-lg border border-neutral-200 bg-white py-2 shadow-lg"
                    role="listbox"
                  >
                    {(["id", "en"] as LanguageCode[])
                      .filter((code) => code !== language)
                      .map((code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => handleLanguageChange(code)}
                          className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100"
                          role="option"
                          aria-selected={false}
                        >
                          {LANGUAGE_LABELS[code]}
                        </button>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={toggleMobileSearch}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-900 transition sm:hidden",
                "hover:bg-neutral-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300",
                isMobileSearchOpen && "bg-neutral-900/5",
              )}
              aria-label={isMobileSearchOpen ? "Tutup pencarian" : "Buka pencarian"}
              aria-expanded={isMobileSearchOpen}
            >
              <SearchIcon size={20} />
            </button>

            <form onSubmit={handleSearchSubmit} className="hidden sm:block">
              <label htmlFor="site-search" className="sr-only">
                {SEARCH_ARIA_LABEL[language]}
              </label>
              <div className="flex h-10 w-48 lg:w-64 items-center overflow-hidden rounded-md bg-neutral-100 transition-colors focus-within:ring-2 focus-within:ring-neutral-300">
                <input
                  id="site-search"
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={SEARCH_PLACEHOLDER[language]}
                  className="flex-1 h-full bg-transparent px-3 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none"
                  aria-label={SEARCH_ARIA_LABEL[language]}
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="flex h-full w-12 items-center justify-center bg-neutral-900 text-white transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-300 focus-visible:outline-none [&>svg]:stroke-[2.2] [&>svg]:w-5 [&>svg]:h-5"
                  aria-label={SEARCH_SUBMIT_LABEL[language]}
                >
                  <SearchIcon size={18} strokeWidth={2.2} color="#fff" aria-hidden="true" focusable="false" />
                </button>
              </div>
            </form>

            <div
              className="hidden lg:flex items-center gap-1 rounded-md bg-neutral-100 p-1"
              role="group"
              aria-label={language === "en" ? "Language selector" : "Pemilih bahasa"}
            >
              {(["id", "en"] as LanguageCode[]).map((code) => {
                const isActive = language === code
                const ariaLabel = isActive
                  ? code === "id"
                    ? "Bahasa Indonesia sedang aktif"
                    : "English currently active"
                  : code === "id"
                    ? "Ganti ke Bahasa Indonesia"
                    : "Switch to English"

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    className={cn(
                      "h-9 px-3 rounded-md text-sm font-medium transition-colors",
                      isActive ? "bg-neutral-900 text-white shadow-sm" : "text-neutral-700 hover:text-neutral-900",
                    )}
                    aria-pressed={isActive}
                    aria-label={ariaLabel}
                  >
                    {LANGUAGE_LABELS[code]}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        id="mobile-navigation"
        initial={false}
        animate={isMobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { height: "auto", opacity: 1 },
          closed: { height: 0, opacity: 0 },
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="overflow-hidden border-t border-neutral-200 bg-white shadow-sm lg:hidden"
      >
        <div className="px-4 py-4 space-y-4">
          <nav className="flex flex-col gap-2" aria-label={navAriaLabel}>
              {NAV_ITEMS.map((item) => {
                const rawHash = item.href.includes("#") ? item.href.slice(item.href.indexOf("#")) : ""
                const resolvedHash = rawHash || NAV_HASH_REDIRECTS[item.href] || ""
                const isAnchorLink = resolvedHash.length > 0
                let isActive = false

                if (isAnchorLink) {
                  if (resolvedHash === "#hero") {
                    isActive = pathname === "/" && (currentHash === "" || currentHash === "#hero")
                  } else {
                    isActive = pathname === "/" && currentHash === resolvedHash
                  }
                } else if (item.href === "/") {
                  isActive = pathname === "/"
                } else {
                  isActive = pathname.startsWith(item.href)
                }

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => {
                    if (isAnchorLink) {
                      setCurrentHash(resolvedHash === "#hero" ? "" : resolvedHash)
                    } else {
                      setCurrentHash("")
                    }
                    setIsMobileMenuOpen(false)
                  }}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-800 hover:bg-neutral-200",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {NAV_LABELS[language][item.key]}
                </Link>
              )
            })}
          </nav>
        </div>
      </motion.div>
    </motion.header>

      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="fixed left-0 right-0 top-12 z-[60] border-b border-neutral-200 bg-white px-4 pb-4 pt-3 shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-[1320px]">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <div className="flex h-11 flex-1 items-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 focus-within:ring-2 focus-within:ring-neutral-300">
                  <input
                    ref={mobileSearchInputRef}
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder={SEARCH_PLACEHOLDER[language]}
                    className="flex-1 h-full bg-transparent px-3 text-sm text-neutral-900 placeholder:text-neutral-500 outline-none"
                    aria-label={SEARCH_ARIA_LABEL[language]}
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    className="flex h-full w-12 items-center justify-center bg-neutral-900 text-white transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                    aria-label={SEARCH_SUBMIT_LABEL[language]}
                  >
                    <SearchIcon size={18} strokeWidth={2.2} color="#fff" aria-hidden="true" focusable="false" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={toggleMobileSearch}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-500 transition hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
                  aria-label="Tutup pencarian"
                >
                  <X size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
