"use client"

import Image from "next/image"
import { Reveal } from "./reveal"

export function UmkmSection() {
  return (
    <section className="py-16 lg:py-20" id="umkm">
      <div className="container-custom">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                About
              </span>
              <p className="mt-5 text-base leading-relaxed text-neutral-600 lg:text-lg">
                Gypzy merupakan reseller produk tas selempang etnik yang menghadirkan desain unik dengan sentuhan budaya
                lokal. Mengutamakan kualitas bahan dan kerapian produksi, Gypzy berkomitmen menyediakan produk yang
                fungsional, stylish, dan bernilai budaya tinggi untuk berbagai kalangan.
              </p>
              <div className="mt-6 flex justify-end">
                <a
                  href="/galeri"
                  className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-900 transition hover:text-neutral-700"
                >
                  <span className="h-px w-10 bg-neutral-900" aria-hidden="true" />
                  VIEW GALLERY
                </a>
              </div>
            </div>
            <div className="relative h-[320px] overflow-hidden lg:h-[380px]">
              <Image
                src="/images/tentang%20kami/IMG_5843.JPG"
                alt="About Gypzy"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
                priority={false}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

