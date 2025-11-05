"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How does the escrow process work?",
    answer:
      "The buyer deposits funds into our escrow, the seller verifies the transaction, and upon mutual confirmation, the funds are released to the seller.",
  },
  {
    question: "What if there is a dispute?",
    answer:
      "Open OTC facilitates dispute resolution by reviewing evidence from both parties and making a fair determination based on the agreed terms.",
  },
  {
    question: "What are the fees?",
    answer:
      "Basic tier is 0.5% per transaction, Priority tier is 0.25% plus a monthly subscription, and Enterprise tier offers custom pricing.",
  },
  {
    question: "Is my cryptocurrency secure?",
    answer:
      "Yes. We use industry-leading security practices and never hold the private keys to your assets. Funds are only released when conditions are met.",
  },
  {
    question: "Can I verify the members in the community?",
    answer:
      "Yes. Our community-maintained scam database and verification system help you identify trusted traders and avoid bad actors.",
  },
  {
    question: "How long does a transaction take?",
    answer:
      "Most transactions complete within 24 hours. Priority members receive faster processing and dedicated support.",
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-border/40 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
      >
        <span className="font-semibold text-left">{question}</span>
        <ChevronDown
          size={20}
          className={`text-accent flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && <div className="px-6 py-4 border-t border-border/40 bg-muted/20 text-foreground/80">{answer}</div>}
    </div>
  )
}

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-8">Frequently Asked Questions</h1>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
