"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import content from "@/data/content.json"

export function MembershipSection() {
  if (!content.membership) {
    return null
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{content.membership.title}</h2>
          <p className="text-lg text-foreground/60">{content.membership.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.membership.tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-8 transition-all ${
                idx === 1 ? "border-accent bg-accent/5 md:scale-105 md:shadow-lg" : "border-border/40 bg-card"
              }`}
            >
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-foreground/60 text-sm mb-6">{tier.description}</p>
              <div className="mb-8">
                <span className="text-4xl font-bold">{tier.fee}</span>
                {tier.fee !== "Custom" && <span className="text-foreground/60"> per transaction</span>}
              </div>

              <Link
                href="/contact"
                className="w-full block text-center px-4 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors mb-6"
              >
                Get Started
              </Link>

              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-accent flex-shrink-0" />
                  <span>Priority processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-accent flex-shrink-0" />
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-accent flex-shrink-0" />
                  <span>Enhanced security</span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
