import type React from "react"
import type { Metadata } from "next"
import { Suspense } from "react"
import { Inter } from "next/font/google"

import "./globals.css"
import { Header } from "@/components/header"
import { ConditionalFooter } from "@/components/conditional-footer"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Gipzy Reseller - Koleksi Tas Handmade",
    template: "%s | Gipzy Reseller",
  },
  description:
    "Gipzy Reseller menghadirkan tas selempang, tote, dan backpack handmade dengan pilihan warna populer untuk kebutuhan harian maupun bisnis reseller.",
  keywords: ["Gipzy", "tas selempang", "tas handmade", "reseller tas", "tas premium"],
  openGraph: {
    siteName: "Gipzy Reseller",
    title: "Gipzy Reseller - Koleksi Tas Handmade",
    description:
      "Eksplorasi koleksi tas Gipzy: selempang, tote, backpack, dan varian warna favorit pelanggan.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gipzy Reseller - Koleksi Tas Handmade",
    description:
      "Eksplorasi koleksi tas Gipzy: selempang, tote, backpack, dan varian warna favorit pelanggan.",
  },
  creator: "Gipzy Reseller",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-neutral-50 pt-12 font-sans text-neutral-900 lg:pt-16">
        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={null}>
          <ConditionalFooter />
        </Suspense>
      </body>
    </html>
  )
}


