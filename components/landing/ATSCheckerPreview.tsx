"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, X, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { GlassCard } from "@/components/shared/GlassCard"
import Link from "next/link"

const keywords = [
  { text: "project management", match: true },
  { text: "stakeholder", match: true },
  { text: "agile", match: true },
  { text: "cross-functional", match: false },
  { text: "strategic planning", match: true },
  { text: "budget ownership", match: false },
  { text: "kpi tracking", match: true },
  { text: "team leadership", match: true },
]

const score = 78

export function ATSCheckerPreview() {
  return (
    <section id="checker" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="See your ATS score in seconds"
          subtitle="Paste a job description and get instant compatibility analysis."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <GlassCard className="mx-auto max-w-4xl overflow-hidden p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-6 sm:p-8 border-b md:border-b-0 md:border-r">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <div className="h-2 w-2 rounded-full bg-destructive" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                </div>
                <div className="space-y-3">
                  <div className="h-3 w-3/4 rounded bg-muted" />
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-5/6 rounded bg-muted" />
                  <div className="h-3 w-2/3 rounded bg-muted" />
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-4/5 rounded bg-muted" />
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <svg className="h-28 w-28 sm:h-32 sm:w-32 -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-muted/50"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                      whileInView={{
                        strokeDashoffset:
                          2 * Math.PI * 56 * (1 - score / 100),
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                      className="text-primary"
                    />
                  </svg>
                  <span className="absolute text-3xl font-bold">{score}%</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  ATS Compatibility Score
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                  {keywords.slice(0, 6).map((kw) => (
                    <span
                      key={kw.text}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        kw.match
                          ? "bg-primary/10 text-primary"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {kw.match ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <X className="h-3 w-3" />
                      )}
                      {kw.text}
                    </span>
                  ))}
                </div>

                <Button size="sm" className="mt-6" asChild>
                  <Link href="/register">
                    Analyze Your Resume
                    <Sparkles className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
