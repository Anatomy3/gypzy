"use client"

import { usePathname } from "next/navigation"
import { Footer } from "./footer"

const HIDDEN_PATH_PREFIXES = ["/galeri"]

export function ConditionalFooter() {
  const pathname = usePathname()

  if (pathname && HIDDEN_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return null
  }

  return <Footer />
}
