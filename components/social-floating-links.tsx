"use client"

import { useEffect, useState } from "react"
import { Facebook, Instagram } from "lucide-react"

import { cn } from "@/lib/utils"

type SocialLink = {
  id: string
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  backgroundClass: string
}

const createImageIcon = (src: string): React.ComponentType<{ className?: string }> => {
  const Icon = ({ className }: { className?: string }) => (
    <img
      src={src}
      alt=""
      className={cn("h-5 w-5 object-contain", className)}
      loading="lazy"
      aria-hidden="true"
    />
  )
  Icon.displayName = "ImageIcon"
  return Icon
}

const TikTokIcon = createImageIcon("/images/kateg/tiktok.png")
const GmailIcon = createImageIcon("/images/kateg/4202011_email_gmail_mail_logo_social_icon.png")

const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1BWRdZpjoB/",
    icon: Facebook,
    backgroundClass: "bg-[#1877F2] hover:bg-[#1665c9]",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/gipzyreseller_ina/",
    icon: Instagram,
    backgroundClass: "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@gypsyresellerindo?_t=ZS-90hUCwji8Rk&_r=1",
    icon: TikTokIcon,
    backgroundClass: "bg-[#010101] hover:bg-[#1f1f1f]",
  },
  {
    id: "contact",
    label: "Email",
    href: "mailto:gypsyresellerindonesia@gmail.com",
    icon: GmailIcon,
    backgroundClass: "bg-[#F97316] hover:bg-[#ea580c]",
  },
]

type SocialFloatingLinksProps = {
  className?: string
}

export function SocialFloatingLinks({ className }: SocialFloatingLinksProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const heroElement = document.querySelector<HTMLElement>("[data-floating-anchor='hero']")
    const footerElement = document.querySelector<HTMLElement>("footer")
    const disableElement = document.querySelector<HTMLElement>("[data-floating-anchor='newsletter']")

    const state = {
      heroIntersecting: true,
      footerIntersecting: false,
      disableIntersecting: false,
    }

    const disableStart = disableElement?.offsetTop ?? Number.POSITIVE_INFINITY

    const update = () => {
      const scrolledPastDisable =
        typeof window !== "undefined" ? window.scrollY + window.innerHeight >= disableStart : false
      setIsVisible(
        !state.heroIntersecting && !state.footerIntersecting && !state.disableIntersecting && !scrolledPastDisable,
      )
    }

    let heroObserver: IntersectionObserver | null = null
    let footerObserver: IntersectionObserver | null = null
    let disableObserver: IntersectionObserver | null = null

    if (heroElement) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          state.heroIntersecting = entry?.isIntersecting ?? false
          update()
        },
        {
          rootMargin: "-120px 0px 0px 0px",
          threshold: [0, 0.1, 0.5],
        },
      )
      heroObserver.observe(heroElement)
    } else {
      state.heroIntersecting = false
      update()
    }

    if (footerElement) {
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          state.footerIntersecting = (entry?.isIntersecting ?? false) && entry.intersectionRatio > 0
          update()
        },
        {
          rootMargin: "0px 0px -60% 0px",
          threshold: [0, 0.1, 0.25],
        },
      )
      footerObserver.observe(footerElement)
    }

    if (disableElement) {
      disableObserver = new IntersectionObserver(
        ([entry]) => {
          state.disableIntersecting = entry?.isIntersecting ?? false
          update()
        },
        {
          rootMargin: "0px 0px -60% 0px",
          threshold: [0, 0.1],
        },
      )
      disableObserver.observe(disableElement)
    } else {
      state.disableIntersecting = false
      update()
    }

    update()

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", update, { passive: true })
    }

    return () => {
      heroObserver?.disconnect()
      footerObserver?.disconnect()
      disableObserver?.disconnect()
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", update)
      }
    }
  }, [])

  return (
    <div
      className={cn(
        "fixed left-0 top-1/2 z-40 -translate-y-1/2 transition-opacity duration-200",
        isVisible ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
      aria-hidden={!isVisible}
    >
      <div className="flex flex-col gap-2 rounded-xl bg-white/90 p-1 shadow-lg backdrop-blur-sm ring-1 ring-black/5 sm:p-1 sm:gap-2">
        {SOCIAL_LINKS.map((link) => {
          const Icon = link.icon
          return (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "group flex h-9 w-9 items-center justify-center rounded-lg fill-white text-white shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white sm:h-11 sm:w-11",
                link.backgroundClass,
              )}
            >
              <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
              <span className="sr-only">{link.label}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}
