"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { GlassCard } from "@/components/shared/GlassCard"
import { templates } from "@/lib/constants"
import Link from "next/link"

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" as const },
  }),
}

const templateStyles: Record<string, string> = {
  Modern: "bg-gradient-to-br from-primary/20 via-background to-accent/10",
  Professional: "bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900",
  Minimal: "bg-background",
  Executive: "bg-gradient-to-br from-amber-50 to-stone-100 dark:from-amber-950/20 dark:to-stone-900",
  Creative: "bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20",
  "ATS Pro": "bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20",
}

export function TemplatesGallery() {
  return (
    <section id="templates" className="border-t bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Choose from professional templates"
          subtitle="Each template is designed to be both ATS-friendly and visually appealing to recruiters."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <GlassCard className="overflow-hidden group cursor-pointer">
                <div
                  className={`h-40 border-b flex items-center justify-center ${templateStyles[template.name]}`}
                >
                  <div className="w-3/4 space-y-2 opacity-60">
                    <div className="h-2 w-1/3 rounded bg-foreground/20" />
                    <div className="h-2 w-full rounded bg-foreground/10" />
                    <div className="h-2 w-5/6 rounded bg-foreground/10" />
                    <div className="h-2 w-4/5 rounded bg-foreground/10" />
                    <div className="h-2 w-2/3 rounded bg-foreground/10" />
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{template.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {template.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Button variant="outline" asChild>
            <Link href="#">
              View All Templates
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
