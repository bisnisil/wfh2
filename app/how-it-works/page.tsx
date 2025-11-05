import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import content from "@/data/content.json"

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-8">How Open OTC Works</h1>

        <div className="space-y-12">
          {content.howItWorks.steps.map((step) => (
            <div key={step.number} className="border-l-4 border-accent pl-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {step.number}
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">{step.title}</h2>
                  <p className="text-foreground/80 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-lg bg-muted/30 border border-border/40">
          <h3 className="text-xl font-bold mb-2">Dispute Resolution</h3>
          <p className="text-foreground/80">
            If either party disputes the transaction, Open OTC will facilitate a resolution process. We review evidence
            from both parties and make a fair determination based on the agreed terms and documented communications.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
