import { ProdukPageClient } from "@/components/produk-page-client"

type LanguageCode = "id" | "en"

type ProductDefinition = {
  id: string
  name: Record<LanguageCode, string>
  price: string
  image: string
  categoryIds: ReadonlyArray<string>
}

const products: readonly ProductDefinition[] = [
  {
    id: "gypsy-sling-natural",
    name: {
      id: "Sling Natural Kanvas",
      en: "Natural Canvas Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/1.png",
    categoryIds: ["tas-pria"],
  },
  {
    id: "gypsy-sling-hitam",
    name: {
      id: "Sling Hitam Tribal",
      en: "Black Tribal Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/2.png",
    categoryIds: ["tas-pria"],
  },
  {
    id: "gypsy-sling-cokelat",
    name: {
      id: "Sling Cokelat Gypsy",
      en: "Gypsy Almond Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/3.png",
    categoryIds: ["tas-pria"],
  },
  {
    id: "color-cream",
    name: {
      id: "Sling Warna Cream",
      en: "Cream Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/imagse.png",
    categoryIds: ["tas-wanita", "cream"],
  },
  {
    id: "color-almond",
    name: {
      id: "Sling Warna Almond",
      en: "Almond Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Almond.png",
    categoryIds: ["tas-wanita", "almond"],
  },
  {
    id: "color-blackjet",
    name: {
      id: "Sling Warna Blackjet",
      en: "Blackjet Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Blackjet.png",
    categoryIds: ["tas-pria", "blackjet"],
  },
  {
    id: "color-butter",
    name: {
      id: "Sling Warna Butter",
      en: "Butter Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Butter.png",
    categoryIds: ["tas-wanita", "butter"],
  },
  {
    id: "color-cairo",
    name: {
      id: "Sling Warna Cairo",
      en: "Cairo Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Cairo.png",
    categoryIds: ["tas-wanita", "cairo"],
  },
  {
    id: "color-dark-brown",
    name: {
      id: "Sling Warna Dark Brown",
      en: "Dark Brown Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Dark%20Brown.png",
    categoryIds: ["tas-pria", "dark-brown"],
  },
  {
    id: "color-navy",
    name: {
      id: "Sling Warna Navy",
      en: "Navy Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Navi.png",
    categoryIds: ["tas-wanita", "navy"],
  },
  {
    id: "color-rodeo",
    name: {
      id: "Sling Warna Rodeo",
      en: "Rodeo Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Rodeo.png",
    categoryIds: ["tas-pria", "rodeo"],
  },
  {
    id: "color-redwine",
    name: {
      id: "Sling Warna Redwine",
      en: "Redwine Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Redwine.png",
    categoryIds: ["tas-wanita", "redwine"],
  },
  {
    id: "color-army",
    name: {
      id: "Sling Warna Army",
      en: "Army Colour Sling",
    },
    price: "Rp 85.000",
    image: "/images/tas-selempang-bahu-pria/Hijau%20Tua.png",
    categoryIds: ["tas-pria", "army"],
  },
] as const

type ProdukPageProps = {
  searchParams?: {
    search?: string
    lang?: "id" | "en"
    category?: string
  }
}

const PRODUCT_CATEGORIES: Record<LanguageCode, Array<{ id: string; label: string; description?: string }>> = {
  id: [
    { id: "all", label: "Semua Produk", description: "Tampilkan semua item" },
    { id: "tas-pria", label: "Tas Selempang & Bahu Pria", description: "7 model" },
    { id: "tas-wanita", label: "Tas Selempang & Bahu Wanita", description: "6 model" },
    { id: "cream", label: "Cream", description: "Temukan tas pilihan dengan nuansa cream yang paling dicari pelanggan." },
    { id: "dark-brown", label: "Dark Brown", description: "Pilihan tas bernuansa dark brown untuk gaya klasik." },
    { id: "blackjet", label: "Blackjet", description: "Tas hitam elegan untuk tampilan profesional dan paling diminati." },
    { id: "almond", label: "Almond", description: "Koleksi tas dengan nuansa almond yang hangat." },
    { id: "cairo", label: "Cairo", description: "Tas dengan nuansa earthy khas warna cairo." },
    { id: "butter", label: "Butter", description: "Pilihan tas dengan warna coklat butter yang lembut." },
    { id: "navy", label: "Navy", description: "Tas bernuansa navy untuk tampilan kasual premium." },
    { id: "rodeo", label: "Rodeo", description: "Varian warna rodeo yang berkarakter." },
    { id: "redwine", label: "Redwine", description: "Tas dengan nuansa redwine yang berani dan menggoda." },
    { id: "army", label: "Army", description: "Tas bernuansa army untuk gaya utilitarian." },
  ],
  en: [
    { id: "all", label: "All Products", description: "Show every item." },
    { id: "tas-pria", label: "Men's Sling & Shoulder Bags", description: "7 styles." },
    { id: "tas-wanita", label: "Women's Sling & Shoulder Bags", description: "6 styles." },
    { id: "cream", label: "Cream", description: "Find the best-selling cream-toned bags." },
    { id: "dark-brown", label: "Dark Brown", description: "Classic dark brown hues for everyday looks." },
    { id: "blackjet", label: "Blackjet", description: "Sleek black bags for professional styling and the most popular." },
    { id: "almond", label: "Almond", description: "Warm almond-coloured bags for daily use." },
    { id: "cairo", label: "Cairo", description: "Earthy Cairo shades inspired by nature." },
    { id: "butter", label: "Butter", description: "Soft brown butter tones for a light aesthetic." },
    { id: "navy", label: "Navy", description: "Navy bags for a premium casual look." },
    { id: "rodeo", label: "Rodeo", description: "Statement bags in bold rodeo tones." },
    { id: "redwine", label: "Redwine", description: "Deep redwine hues for standout moments and unique." },
    { id: "army", label: "Army", description: "Utility-inspired styles in army colours." },
  ],
}

export default function ProdukPage({ searchParams }: ProdukPageProps) {
  const language: LanguageCode = searchParams?.lang === "en" ? "en" : "id"
  const categories = PRODUCT_CATEGORIES[language]
  const requestedCategory = (searchParams?.category ?? "all").toLowerCase()
  const categoryExists = categories.some((category) => category.id === requestedCategory)
  const initialCategory = categoryExists ? requestedCategory : "all"
  const rawSearchTerm = searchParams?.search ?? ""
  const localizedProducts = products.map(({ name, ...rest }) => ({
    ...rest,
    name: name[language],
  }))

  return (
    <ProdukPageClient
      products={localizedProducts}
      categories={categories}
      language={language}
      initialSearch={rawSearchTerm}
      initialCategory={initialCategory}
    />
  )
}
