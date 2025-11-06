"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Mail } from "lucide-react"
import { Reveal } from "./reveal"
import { BlurPanel } from "./blur-panel"
import { AnimatedText } from "./animated-text"
import { ContactAvatars } from "./contact-avatars"
import { useLanguage, type LanguageCode } from "@/hooks/use-language"

type FormStatus = "idle" | "loading" | "success" | "error"

const NEWSLETTER_COPY: Record<
  LanguageCode,
  {
    heading: string
    headingAccent: string
    description: string
    form: {
      nameLabel: string
      namePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      subjectLabel: string
      subjectPlaceholder: string
      messageLabel: string
      messagePlaceholder: string
      submit: string
      submitting: string
      success: string
      error: string
    }
    whatsappCta: string
    whatsappNote: string
  }
> = {
  id: {
    heading: "Terhubung langsung dengan Gipzy",
    headingAccent: "melalui email atau WhatsApp.",
    description:
      "Tim kami siap membantu kebutuhan reseller, kolaborasi, atau pertanyaan lainnya. Pilih jalur kontak favoritmu di bawah ini.",
    form: {
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkapmu",
      emailLabel: "Email",
      emailPlaceholder: "emailmu@example.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Topik pesan",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan kebutuhanmu, kami akan balas secepatnya.",
      submit: "Kirim Email ke Gipzy",
      submitting: "Mengirim...",
      success: "Terima kasih! Pesanmu sudah terkirim. Tim kami akan merespons via email.",
      error: "Maaf, terjadi kendala saat mengirim. Pastikan email & pesan terisi lalu coba lagi.",
    },
    whatsappCta: "Hubungi WhatsApp",
    whatsappNote:
      "Kami aktif merespons setiap hari kerja pukul 09.00-18.00 WIB. Kirim pesan kapan saja, kami akan segera kembali kepada Anda.",
  },
  en: {
    heading: "Connect directly with Gipzy",
    headingAccent: "via email or WhatsApp.",
    description:
      "Our team is ready to support resellers, collaboration ideas, and any questions you may have. Pick your preferred channel below.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Message topic",
      messageLabel: "Message",
      messagePlaceholder: "Tell us what you need and we'll get back to you shortly.",
      submit: "Send Email to Gipzy",
      submitting: "Sending...",
      success: "Thank you! Your message is on its way. We'll reply via email soon.",
      error: "Sorry, something went wrong. Please fill in your email and message, then try again.",
    },
    whatsappCta: "Chat via WhatsApp",
    whatsappNote:
      "We actively respond on business days from 09:00–18:00 WIB. Reach out anytime—we’ll follow up as soon as possible.",
  },
}

export function NewsletterSection() {
  const language = useLanguage("id")
  const copy = NEWSLETTER_COPY[language]
  const [formStatus, setFormStatus] = useState<FormStatus>("idle")
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    if (formStatus === "success" || formStatus === "error") {
      setFormStatus("idle")
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formValues.email || !formValues.message) {
      setFormStatus("error")
      return
    }

    setFormStatus("loading")

    try {
      const response = await fetch("https://formsubmit.co/ajax/gypsyresellerindonesia@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formValues,
          _subject: `${language === "en" ? "New message from" : "Pesan baru dari"} ${
            formValues.name || (language === "en" ? "a Gipzy visitor" : "pengunjung Gipzy")
          }`,
          _template: "box",
          _captcha: "false",
          _replyto: formValues.email,
          _next: typeof window !== "undefined" ? window.location.href : "",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed request")
      }

      setFormStatus("success")
      setFormValues({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      console.error("Failed to send message", error)
      setFormStatus("error")
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-32" data-floating-anchor="newsletter">
      <div className="container-custom">
        <Reveal>
          <div className="max-w-2xl mx-auto">
            <BlurPanel className="p-8 lg:p-12 bg-white/40 backdrop-blur-md grain-texture">
              <div className="mb-8">
                <div className="flex justify-center mb-6">
                  <ContactAvatars />
                </div>
                <div className="text-center">
                  <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                    <AnimatedText text={copy.heading} delay={0.2} />
                    <span className="italic font-light">
                      <AnimatedText text={copy.headingAccent} delay={0.5} />
                    </span>
                  </h2>
                  <p className="text-lg text-neutral-600">{copy.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex flex-col text-sm font-medium text-neutral-700">
                      {copy.form.nameLabel}
                      <input
                        type="text"
                        name="name"
                        value={formValues.name}
                        onChange={handleChange}
                        placeholder={copy.form.namePlaceholder}
                        className="mt-1 h-11 rounded-lg border border-neutral-200 bg-white/80 px-3 text-neutral-900 shadow-sm transition focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                        autoComplete="name"
                      />
                    </label>
                    <label className="flex flex-col text-sm font-medium text-neutral-700">
                      {copy.form.emailLabel}
                      <input
                        type="email"
                        name="email"
                        value={formValues.email}
                        onChange={handleChange}
                        placeholder={copy.form.emailPlaceholder}
                        required
                        className="mt-1 h-11 rounded-lg border border-neutral-200 bg-white/80 px-3 text-neutral-900 shadow-sm transition focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                        autoComplete="email"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col text-sm font-medium text-neutral-700">
                    {copy.form.subjectLabel}
                    <input
                      type="text"
                      name="subject"
                      value={formValues.subject}
                      onChange={handleChange}
                      placeholder={copy.form.subjectPlaceholder}
                      className="mt-1 h-11 rounded-lg border border-neutral-200 bg-white/80 px-3 text-neutral-900 shadow-sm transition focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                    />
                  </label>
                  <label className="flex flex-col text-sm font-medium text-neutral-700">
                    {copy.form.messageLabel}
                    <textarea
                      name="message"
                      value={formValues.message}
                      onChange={handleChange}
                      placeholder={copy.form.messagePlaceholder}
                      required
                      rows={4}
                      className="mt-1 rounded-lg border border-neutral-200 bg-white/80 px-3 py-2 text-neutral-900 shadow-sm transition focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                    />
                  </label>
                  <motion.button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                    whileHover={{ scale: formStatus === "loading" ? 1 : 1.02 }}
                    whileTap={{ scale: formStatus === "loading" ? 1 : 0.98 }}
                    disabled={formStatus === "loading"}
                  >
                    <Mail size={18} />
                    {formStatus === "loading" ? copy.form.submitting : copy.form.submit}
                  </motion.button>
                  <AnimatePresence mode="wait">
                    {formStatus === "success" && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-lg bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-600"
                      >
                        {copy.form.success}
                      </motion.p>
                    )}
                    {formStatus === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-lg bg-rose-500/15 px-3 py-2 text-sm font-medium text-rose-600"
                      >
                        {copy.form.error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>

                <motion.a
                  href="https://wa.me/6285805908809"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-500 text-white py-4 rounded-full font-medium hover:bg-green-600 transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded-full bg-white/20">
                    <Image
                      src="/images/kateg/WA%20business.png"
                      alt="WhatsApp"
                      fill
                      sizes="20px"
                      className="object-contain"
                    />
                  </span>
                  <span className="text-center">{copy.whatsappCta}</span>
                </motion.a>
              </div>

              <p className="text-xs text-neutral-500 text-center mt-6">{copy.whatsappNote}</p>
            </BlurPanel>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
