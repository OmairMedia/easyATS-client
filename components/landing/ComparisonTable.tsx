"use client"

import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { comparisonRows } from "@/lib/constants"

const competitors = [
  { key: "easyats", label: "EasyATS" },
  { key: "canva", label: "Canva" },
  { key: "msWord", label: "MS Word" },
  { key: "resumeIo", label: "Resume.io" },
] as const

export function ComparisonTable() {
  return (
    <section id="comparison" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How we stack up"
          subtitle="See why EasyATS is the smarter choice for ATS optimization."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 overflow-x-auto"
        >
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b">
                <th className="pb-4 text-left text-sm font-semibold text-muted-foreground">
                  Features
                </th>
                {competitors.map((c) => (
                  <th
                    key={c.key}
                    className={`pb-4 text-center text-sm font-semibold ${
                      c.key === "easyats" ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {c.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b transition-colors hover:bg-muted/30 ${
                    i % 2 === 0 ? "bg-muted/10" : ""
                  }`}
                >
                  <td className="py-4 pr-4 text-sm">{row.feature}</td>
                  {competitors.map((c) => (
                    <td key={c.key} className="py-4 text-center">
                      {row[c.key] ? (
                        <Check className="mx-auto h-4 w-4 text-primary" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
