"use client"

import {
  Search,
  FileCheck,
  Wand,
  Gauge,
  Download,
  Shield,
  type LucideIcon,
} from "lucide-react"
import { motion } from "framer-motion"
import { GlassCard } from "@/components/shared/GlassCard"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { features } from "@/lib/constants"

const iconMap: Record<string, LucideIcon> = {
  search: Search,
  "file-check": FileCheck,
  wand: Wand,
  gauge: Gauge,
  download: Download,
  shield: Shield,
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Everything you need to pass ATS"
          subtitle="AI-powered tools that analyze, optimize, and transform your resume for every application."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div key={feature.title} variants={cardVariants}>
                <GlassCard className="p-6 h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
