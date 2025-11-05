"use client"

import { useState } from "react"
import content from "@/data/content.json"
import { ChevronDown } from "lucide-react"

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-border/40 rounded-lg overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
      >
        <span className="font-semibold text-left">{question}</span>
        <ChevronDown
          size={20}
          className={`text-accent flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="px-6 py-4 border-t border-border/40 bg-muted/20 text-foreground/80 animate-in fade-in duration-300">
          {answer}
        </div>
      )}
    </div>
  )
}

export function FAQSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background/80 to-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{content.faq.title}</h2>
          <p className="text-lg text-foreground/70 text-balance">{content.faq.subtitle}</p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {content.faq.items.map((item, idx) => (
            <FAQItem key={idx} question={item.question} answer={item.answer} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground/70 mb-4">Still have questions?</p>
          <a
            href="https://t.me/bisnisil"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent/90 text-background font-semibold rounded-lg transition-colors duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
