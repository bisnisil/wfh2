"use client"
import { Heart } from "lucide-react"
import content from "@/data/content.json"

export function TrustSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{content.trust.title}</h2>
          <p className="text-lg text-foreground/60 mb-6 max-w-2xl mx-auto">{content.trust.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.trust.bullets.map((bullet, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-6 rounded-lg border border-border/40 bg-card hover:bg-card/80 transition-colors"
            >
              <Heart className="text-accent flex-shrink-0 w-6 h-6 mt-1" />
              <p className="text-foreground/80">{bullet}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
