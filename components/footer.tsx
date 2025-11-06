"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Facebook, Instagram } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

const createLucideIcon = (Icon: typeof Facebook) => {
  const Wrapped = ({ className }: { className?: string }) => (
    <Icon className={cn("h-5 w-5", className)} aria-hidden="true" />
  )
  Wrapped.displayName = "FooterLucideIcon"
  return Wrapped
}

const createImageIcon = (src: string): React.ComponentType<{ className?: string }> => {
  const Icon = ({ className }: { className?: string }) => (
    <img src={src} alt="" loading="lazy" aria-hidden="true" className={cn("h-5 w-5 object-contain", className)} />
  )
  Icon.displayName = "FooterImageIcon"
  return Icon
}

const InstagramIcon = createLucideIcon(Instagram)
const FacebookIcon = createLucideIcon(Facebook)
const TikTokIcon = createImageIcon("/images/kateg/tiktok.png")
const GmailIcon = createImageIcon("/images/kateg/4202011_email_gmail_mail_logo_social_icon.png")

type FooterSection = {
  title: string
  links: { name: string; href: string }[]
}

type FooterCopy = {
  introTitle: string
  introDescription: string
  sections: FooterSection[]
  legal: { name: string; href: string }[]
  copyright: string
}

const FOOTER_COPY: Record<LanguageCode, FooterCopy> = {
  id: {
    introTitle: "Gipzy Reseller",
    introDescription:
      "Gipzy menghadirkan tas gypsy handmade dengan sentuhan bohemian modern. Dirancang untuk menemani aktivitas harian, perjalanan singkat, hingga momen cerita paling personal.",
    sections: [
      {
        title: "Koleksi",
        links: [
          { name: "Tas Selempang & Bahu", href: "/produk?category=tas-wanita" },
          { name: "Tas Pria", href: "/produk?category=tas-pria" },
          { name: "Varian Warna", href: "/#kategori" },
          { name: "Produk Terlaris", href: "/#produk-terlaris" },
          { name: "Katalog Lengkap", href: "/produk" },
        ],
      },
      {
        title: "Perusahaan",
        links: [
          { name: "Tentang Gypsy", href: "/tentang-kami" },
          { name: "Studio & Workshop", href: "/tentang-kami#perjalanan" },
          { name: "Kolaborasi", href: "/tentang-kami#komunitas" },
          { name: "Program Reseller", href: "/#contact" },
          { name: "Karier", href: "#" },
        ],
      },
      {
        title: "Bantuan",
        links: [
          { name: "Hubungi Kami", href: "/#contact" },
          { name: "Panduan Ukuran", href: "#" },
          { name: "Perawatan Tas", href: "#" },
          { name: "Pengiriman", href: "#" },
          { name: "Retur & Tukar", href: "#" },
        ],
      },
    ],
    legal: [
      { name: "Kebijakan Privasi", href: "#" },
      { name: "Syarat Layanan", href: "#" },
      { name: "Cookies", href: "#" },
    ],
    copyright: "Hak cipta © {year} Gipzy Reseller. Seluruh hak dilindungi.",
  },
  en: {
    introTitle: "Gipzy Reseller",
    introDescription:
      "Gipzy crafts handmade gypsy-inspired bags with a modern bohemian touch. Designed to accompany daily adventures, short getaways, and your most personal stories.",
    sections: [
      {
        title: "Collections",
        links: [
          { name: "Sling & Shoulder Bags", href: "/produk?category=tas-wanita" },
          { name: "Men's Bags", href: "/produk?category=tas-pria" },
          { name: "Colour Variants", href: "/#kategori" },
          { name: "Best Sellers", href: "/#produk-terlaris" },
          { name: "Full Catalogue", href: "/produk" },
        ],
      },
      {
        title: "Company",
        links: [
          { name: "About Gipzy", href: "/tentang-kami" },
          { name: "Studio & Workshop", href: "/tentang-kami#perjalanan" },
          { name: "Collaborations", href: "/tentang-kami#komunitas" },
          { name: "Reseller Program", href: "/#contact" },
          { name: "Careers", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { name: "Contact Us", href: "/#contact" },
          { name: "Sizing Guide", href: "#" },
          { name: "Bag Care", href: "#" },
          { name: "Shipping", href: "#" },
          { name: "Returns & Exchanges", href: "#" },
        ],
      },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookies", href: "#" },
    ],
    copyright: "© {year} Gipzy Reseller. All rights reserved.",
  },
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/gipzyreseller_ina/",
    className: "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]",
  },
  { name: "Facebook", icon: FacebookIcon, href: "https://www.facebook.com/share/1BWRdZpjoB/", className: "bg-[#1877f2]" },
  {
    name: "TikTok",
    icon: TikTokIcon,
    href: "https://www.tiktok.com/@gypsyresellerindo?_t=ZS-90hUCwji8Rk&_r=1",
    className: "bg-black",
  },
  { name: "Email", icon: GmailIcon, href: "mailto:gypsyresellerindonesia@gmail.com", className: "bg-[#f97316]" },
]

export function Footer() {
  const language = useLanguage("id")
  const copy = FOOTER_COPY[language]
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#222222] bg-[#222222] text-white">
      <div className="container-custom pt-24 pb-16 lg:pt-28 lg:pb-20">
        <div className="h-6 lg:h-10" aria-hidden="true" />
        <div className="mb-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-4 text-2xl font-bold text-white">{copy.introTitle}</h3>
              <p className="mb-6 leading-relaxed text-white/70">{copy.introDescription}</p>
              <div className="flex space-x-4">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-lg text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900",
                      social.className,
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-12">
              {copy.sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 className="mb-4 font-semibold text-white">{section.title}</h4>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <a
                          href={link.href}
                          className="group flex items-center text-white/70 transition-colors duration-200 hover:text-white"
                        >
                          {link.name}
                          <ArrowUpRight
                            size={14}
                            className="ml-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="flex items-center justify-center border-t border-white/15 pt-6 pb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center space-y-2 text-center text-sm text-white/60 sm:flex-row sm:space-y-0 sm:space-x-6">
            <p>{copy.copyright.replace("{year}", currentYear.toString())}</p>
            <div className="flex space-x-6">
              {copy.legal.map((link) => (
                <a key={link.name} href={link.href} className="transition-colors hover:text-white">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
