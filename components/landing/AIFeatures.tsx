"use client"

import {
  Wand,
  SpellCheck,
  FileText,
  List,
  Lightbulb,
  File,
  Share2,
  Target,
  type LucideIcon,
} from "lucide-react"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { GlassCard } from "@/components/shared/GlassCard"
import { aiFeatures } from "@/lib/constants"

const iconMap: Record<string, LucideIcon> = {
  wand: Wand,
  "spell-check": SpellCheck,
  "file-text": FileText,
  list: List,
  lightbulb: Lightbulb,
  file: File,
  share2: Share2,
  target: Target,
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
}

export function AIFeatures() {
  return (
    <section id="ai-features" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="AI-powered tools at your fingertips"
          subtitle="Eight intelligent features to transform every part of your job application."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {aiFeatures.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div key={feature.title} variants={cardVariants}>
                <GlassCard
                  hover={false}
                  className="flex flex-col items-center gap-2 p-4 sm:p-6 text-center"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-10 sm:w-10">
                    {Icon && <Icon className="h-4 w-4 sm:h-5 sm:w-5" />}
                  </div>
                  <span className="text-xs font-medium sm:text-sm">
                    {feature.title}
                  </span>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
