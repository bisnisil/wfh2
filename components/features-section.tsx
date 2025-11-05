"use client"

import { useEffect, useRef, useState } from "react"
import content from "@/data/content.json"
import { Check } from "lucide-react"

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1 },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-background/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{content.features.title}</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">{content.features.subtitle}</p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.features.items.map((item, idx) => (
            <div
              key={idx}
              data-index={idx}
              className={`group relative p-6 rounded-xl border border-border/40 bg-muted/20 hover:border-accent/50 hover:bg-muted/40 transition-all duration-500 transform ${
                visibleItems.includes(idx) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {/* Background accent */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={16} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-balance leading-snug">{item.title}</h3>
                </div>
                <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-accent/20 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
