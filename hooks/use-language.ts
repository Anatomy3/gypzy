"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export type LanguageCode = "id" | "en"

const isLanguageCode = (value: unknown): value is LanguageCode => value === "id" || value === "en"

const readDocumentLanguage = (): LanguageCode | null => {
  if (typeof document === "undefined") {
    return null
  }

  const lang = document.documentElement.lang?.toLowerCase()
  if (isLanguageCode(lang)) {
    return lang
  }

  return null
}

const readStoredLanguage = (): LanguageCode | null => {
  if (typeof window === "undefined") {
    return null
  }

  const stored = window.localStorage.getItem("preferredLanguage")
  if (isLanguageCode(stored)) {
    return stored
  }

  return null
}

export function useLanguage(defaultLanguage: LanguageCode = "id") {
  const searchParams = useSearchParams()
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const urlLang = searchParams?.get("lang")
    if (isLanguageCode(urlLang)) {
      return urlLang
    }

    const stored = readStoredLanguage()
    if (stored) {
      return stored
    }

    const docLang = readDocumentLanguage()
    if (docLang) {
      return docLang
    }

    return defaultLanguage
  })

  useEffect(() => {
    const urlLang = searchParams?.get("lang")
    if (isLanguageCode(urlLang) && urlLang !== language) {
      setLanguage(urlLang)
      return
    }

    const stored = readStoredLanguage()
    if (stored && stored !== language) {
      setLanguage(stored)
      return
    }

    const docLang = readDocumentLanguage()
    if (docLang && docLang !== language) {
      setLanguage(docLang)
    }
  }, [searchParams, language])

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("preferredLanguage", language)
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = language
    }
  }, [language])

  return language
}
