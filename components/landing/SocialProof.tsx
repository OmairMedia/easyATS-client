"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Star } from "lucide-react"

interface CounterProps {
  end: number
  suffix: string
  label: string
  prefix?: string
}

function AnimatedCounter({ end, suffix, label, prefix }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const duration = 2000
    const increment = end / (duration / 16)
    let raf: number

    const animate = () => {
      start += increment
      if (start < end) {
        setCount(Math.floor(start))
        raf = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [isInView, end])

  return (
    <div className="text-center">
      <div className="text-3xl font-bold tracking-tight sm:text-4xl">
        {prefix}
        <span ref={ref}>{count.toLocaleString()}</span>
        {suffix}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

const stats = [
  { end: 50000, suffix: "+", label: "Active Users" },
  { end: 120000, suffix: "+", label: "Resumes Optimized" },
  { end: 34, suffix: "pt", label: "Avg. Score Boost", prefix: "+" },
  { end: 89, suffix: "%", label: "Interview Success Rate" },
]

const companies = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix",
]

export function SocialProof() {
  return (
    <section className="border-y bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} />
          ))}
        </motion.div>

        <div className="mt-12">
          <div className="mb-6 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-primary text-primary"
              />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">
              4.9/5 from 2,500+ reviews
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {companies.map((company) => (
              <span
                key={company}
                className="text-sm font-semibold text-muted-foreground/50"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
