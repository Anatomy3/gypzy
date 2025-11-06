"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { cn } from "@/lib/utils"

const TEAM_MEMBERS = [
  {
    name: "Lingga",
    role: "Lead Customer Care",
    image: "/images/kateg/lingga.png",
  },
  {
    name: "Bagus",
    role: "Produk & QC",
    image: "/images/kateg/bagus.png",
  },
  {
    name: "Ilham",
    role: "Reseller Development",
    image: "/images/kateg/ilham.png",
  },
  {
    name: "Abigail",
    role: "Brand Partnerships",
    image: "/images/kateg/abigail.png",
  },
  {
    name: "Jehan",
    role: "Logistik & Fulfillment",
    image: "/images/kateg/jehan.png",
  },
  {
    name: "Aini",
    role: "Community Storyteller",
    image: "/images/kateg/aini.png",
  },
] as const

type TeamMember = (typeof TEAM_MEMBERS)[number]

export function ContactAvatars({ className }: { className?: string }) {
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null)

  const handleEnter = (member: TeamMember) => {
    setHoveredMember(member)
  }

  const handleLeave = (member: TeamMember) => {
    setHoveredMember((current) => (current?.name === member.name ? null : current))
  }

  return (
    <div className={cn("relative flex w-full flex-col items-center pt-6", className)}>
      <div className="flex items-center justify-center">
        {TEAM_MEMBERS.map((member, index) => {
          const isHovered = hoveredMember?.name === member.name
          return (
            <div key={member.name} className={cn("relative", index > 0 && "-ml-3")}>
              <motion.button
                type="button"
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.96 }}
                onMouseEnter={() => handleEnter(member)}
                onMouseLeave={() => handleLeave(member)}
                onFocus={() => handleEnter(member)}
                onBlur={() => handleLeave(member)}
                onClick={() => handleEnter(member)}
                className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-lg ring-1 ring-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
                style={{
                  zIndex: isHovered ? TEAM_MEMBERS.length + 5 : index + 1,
                }}
              >
                <motion.img
                  src={member.image}
                  alt={`Tim Gipzy - ${member.name}`}
                  className="h-full w-full object-cover"
                  initial={false}
                  animate={{ scale: isHovered ? 1.05 : 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                />
              </motion.button>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 18 } }}
                    exit={{ opacity: 0, y: 12, scale: 0.9, transition: { duration: 0.12 } }}
                    className="absolute left-1/2 bottom-full z-40 mb-3 w-max -translate-x-1/2 rounded-2xl bg-neutral-900 px-4 py-2 text-white shadow-lg"
                  >
                    <p className="text-sm font-semibold">{member.name}</p>
                    <p className="text-xs text-white/70">{member.role}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
