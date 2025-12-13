"use client"

import Image from "next/image"
import { Leaf, Mail, Map as MapIcon, PackageCheck, Palette, PhoneCall, Recycle, Scissors, Sparkles, Users2 } from "lucide-react"

const STATS = [
  {
    label: "Dirintis",
    value: "2014",
    description: "Gypsy muncul sebagai lini tas harian dari studio rumahan di Bandung.",
  },
  {
    label: "Kota Kreasi",
    value: "3",
    description: "Workshop aktif di Bandung, Yogyakarta, dan Denpasar menjaga roh craft Gypsy.",
  },
  {
    label: "Tas Dibawa",
    value: "45K+",
    description: "Koleksi ritel, rilisan komunitas, serta proyek kolaborasi yang berkeliling nusantara.",
  },
]

const VALUES = [
  {
    icon: Sparkles,
    title: "Ruh Nomaden",
    description:
      "Tas Gypsy dirancang untuk bergerak bebas: ringan, adaptif, dan selalu punya detail kejutan.",
  },
  {
    icon: Leaf,
    title: "Craft Lokal Relevan",
    description:
      "Tekstil tangan, kulit nabati, hingga hardware custom diproses bersama artisan yang kami dampingi.",
  },
  {
    icon: Users2,
    title: "Komunitas Inti",
    description:
      "Reseller, musisi, dan pejalan jadi teman diskusi sejak awal sehingga setiap rilisan terasa dekat.",
  },
  {
    icon: Recycle,
    title: "Aftercare Sepanjang Jalan",
    description:
      "Servis repair, re-dye, dan upgrade strap memastikan tas Gypsy terus menemani cerita barumu.",
  },
]

const CRAFT_STEPS = [
  {
    icon: Palette,
    title: "Pemetaan Cerita",
    copy: "Kami memulai dari kisah perjalanan pelanggan, arsip kain, dan warna kota yang sedang kami jelajahi.",
  },
  {
    icon: Scissors,
    title: "Pattern Studio",
    copy: "Prototipe disusun manual, diuji ergonomi, lalu disesuaikan dengan kebutuhan perangkat harian.",
  },
  {
    icon: PackageCheck,
    title: "Uji Lapangan",
    copy: "Sebelum diproduksi, tas dibawa berkendara, naik commuter, hingga touring untuk memastikan daya tahannya.",
  },
]

const MILESTONES = [
  {
    year: "2014",
    title: "Pop-up Pertama",
    copy:
      "Gypsy meluncur lewat pop-up market di Bandung, memperkenalkan sling bag modular yang langsung sold out.",
  },
  {
    year: "2017",
    title: "Jaringan Reseller",
    copy:
      "Komunitas Gipzy Reseller terbentuk untuk menjangkau kota-kota baru dan menjaga standar pelayanan.",
  },
  {
    year: "2020",
    title: "Studio Kolaborasi",
    copy:
      "House of Gypsy berdiri dan membuka ruang kolaborasi bagi artisan kain, pembuat aksesori, dan storyteller.",
  },
  {
    year: "Sekarang",
    title: "Circular Journey",
    copy:
      "Kami fokus pada produk tahan lama, layanan aftercare, dan rilisan berbasis komunitas supaya cerita Gypsy terus hidup.",
  },
]

const COMMUNITY_STORIES = [
  {
    quote:
      "Gypsy selalu jadi tas favoritku untuk on-set. Kompartemen lengkap tapi tetap ringan, jadi kru bisa bergerak cepat.",
    source: "Raras - Wardrobe Stylist",
  },
  {
    quote: "Saya pakai Gypsy saat weekend ride. Strap-nya empuk dan mudah diatur, barang tetap aman walau jalanan macet.",
    source: "Bayu - Komunitas Motor Bandung",
  },
  {
    quote:
      "Sejak 2019 saya membagikan Gypsy ke pelanggan kafe. Produk ini punya cerita dan kualitas yang bikin mereka kembali lagi.",
    source: "Icha - Reseller Surabaya",
  },
]

export default function TentangKamiPage() {
  return (
    <main className="bg-background">
      <section className="relative overflow-hidden" data-floating-anchor="hero">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Studio Gipzy"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/30" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-24 sm:py-28 lg:py-32 text-white">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.35em] text-white/80">
            Tentang Gypsy
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Merayakan jiwa nomaden lewat tas Gypsy yang hangat dan fungsional.
          </h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg text-white/80">
           Gypsy lahir dari ide sederhana pembuatan tas yang mendukung gaya hidup urban tanpa mengorbankan sentuhan personal.
           Setiap tas dirancang dengan desain modular, bahan ramah lingkungan, dan detail yang diperhatikan dengan cermat, sehingga terasa nyaman sejak pertama dipakai.
           Bersama jaringan Gipzy Reseller, kami ingin membagikan pengalaman memakai tas yang fleksibel, stylish, dan selalu dekat dengan penggunanya.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STATS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/15 bg-white/10 px-5 py-4 text-left backdrop-blur"
              >
                <p className="text-3xl font-semibold">{item.value}</p>
                <p className="mt-1 text-sm font-medium uppercase tracking-wide text-white/60">{item.label}</p>
                <p className="mt-2 text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-foreground lg:text-4xl">Cerita yang kami bawa</h2>
            <p className="leading-relaxed text-muted-foreground">
              Gypsy lahir dari studio kecil di Bandung ketika para pendirinya mencari tas yang luwes untuk berkendara,
              bekerja, dan menonton gigs. Setelah teruji di komunitas, desain Gypsy menyebar lewat jaringan reseller yang
              percaya pada cerita nomaden modern.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Kini Gypsy mengoperasikan studio kolaboratif bersama Gipzy Reseller, mengawasi produksi di beberapa kota,
              dan menjaga kedekatan dengan pemakai. Fokus kami tidak berubah: tas multifungsi yang menyatukan kenyamanan,
              craft lokal, dan cerita perjalananmu.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title} className="rounded-xl border border-border bg-card px-5 py-6 shadow-sm">
                <value.icon className="h-6 w-6 text-neutral-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-5">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/70">
              Cara kami bekerja
            </span>
            <h2 className="text-3xl font-semibold lg:text-4xl">Dari sketsa ke tas favoritmu</h2>
            <p className="text-white/80">
              Setiap rilisan Gypsy digarap secara kolaboratif. Tim desain, artisan, dan komunitas pemakai duduk bersama
              menguji fungsi, mengecek bahan, dan memastikan tas siap menemani perjalanan jarak dekat maupun jauh.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {CRAFT_STEPS.map((step) => (
                <div key={step.title} className="rounded-xl border border-white/10 bg-white/5 px-4 py-5">
                  <step.icon className="h-6 w-6 text-white/80" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/workshop-and-materials.jpg"
              alt="Workshop Gipzy"
              fill
              className="object-cover"
              sizes="600px"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-black/60 px-5 py-4 text-sm text-white/80 backdrop-blur">
              "Gypsy selalu berangkat dari rasa penasaran pemakainya. Kalau sebuah tas tahan di perjalanan mereka, berarti
              ia siap dirilis." - Tim produksi Gypsy
            </div>
          </div>
        </div>
      </section>

      <section id="perjalanan" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-3xl font-semibold text-foreground lg:text-4xl">Jejak perjalanan Gypsy</h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Setiap fase lahir dari kepercayaan komunitas yang membawa Gypsy ke kotanya masing-masing.
        </p>
        <div className="mt-10 space-y-10 border-l border-border pl-6 lg:pl-8">
          {MILESTONES.map((item) => (
            <div key={item.year} className="relative">
              <span className="absolute -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-neutral-900 bg-background text-xs font-semibold">
                -
              </span>
              <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">{item.year}</div>
              <h3 className="mt-1 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="komunitas" className="py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-neutral-100 px-6 py-12 shadow-lg">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-neutral-900 lg:text-4xl">Suara komunitas Gypsy</h2>
              <p className="text-neutral-600">
                Gypsy dibentuk oleh cerita pemakainya. Dari kreator visual, pejalan, hingga reseller, mereka membawa tas
                ini ke medan yang berbeda dan membantu kami terus berevolusi.
              </p>
              <div className="grid gap-4">
                {COMMUNITY_STORIES.map((story) => (
                  <figure
                    key={story.source}
                    className="rounded-2xl border border-neutral-200 bg-white/80 p-6 shadow-sm backdrop-blur"
                  >
                    <blockquote className="text-neutral-700">"{story.quote}"</blockquote>
                    <figcaption className="mt-3 text-sm font-semibold text-neutral-500">{story.source}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="space-y-5 rounded-3xl bg-neutral-900 px-6 py-8 text-white shadow-inner">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Gypsy di kota kamu
              </span>
              <h3 className="text-2xl font-semibold lg:text-3xl">Titipkan kisahmu ke Gypsy</h3>
              <p className="text-white/80">
                Mau membawa Gypsy ke ruang baru? Tim kami siap berdialog mengenai kolaborasi, rilisan komunitas, dan
                program reseller yang berdampak.
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-white/90"
                >
                  Hubungi Gypsy
                </a>
                <a
                  href="mailto:hello@gipzy.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  hello@gipzy.com
                </a>
                <a
                  href="https://wa.me/6285805908809"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Gypsy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


