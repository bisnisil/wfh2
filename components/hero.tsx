"use client"
import { ArrowRight } from "lucide-react"
import content from "@/data/content.json"
import config from "@/data/site-config.json"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6 inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
          <span className="text-sm font-medium text-accent">Secure Escrow Service</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">{content.hero.title}</h1>

        <p className="text-lg md:text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
          {content.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={config.social.telegramGroup}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-all hover:scale-105 inline-flex items-center gap-2"
          >
            {content.hero.ctaPrimary}
            <ArrowRight size={18} />
          </a>
          <a
            href="https://t.me/airdropWFH"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-lg border border-border bg-background text-foreground font-semibold hover:bg-muted/50 transition-all inline-flex items-center gap-2"
          >
            {content.hero.ctaSecondary}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
