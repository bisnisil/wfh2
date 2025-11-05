import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-8">About Open OTC</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-foreground/80">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p>
              Open OTC is dedicated to providing secure, transparent, and community-driven escrow services for
              peer-to-peer cryptocurrency transactions. We believe that trust and transparency are the foundation of
              safe trading.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Who We Are</h2>
            <p>
              Built and presented by Airdrop WFH, <strong>Open OTC</strong> combines years of experience in
              cryptocurrency with a commitment to user safety and satisfaction. We understand the unique challenges of
              OTC trading and have designed a platform specifically to address them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Why Open OTC?</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Neutral third-party that never takes sides</li>
              <li>Community-maintained reputation system</li>
              <li>Clear, documented processes for every transaction</li>
              <li>Priority support for verified members</li>
              <li>Commitment to transparency and fair pricing</li>
            </ul>
          </section>

          <section className="pt-8">
            <a
              href="https://t.me/AirdropWFH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-all hover:scale-105"
            >
              Visit Airdrop WFH
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
