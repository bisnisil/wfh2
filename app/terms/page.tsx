import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import legal from "@/data/legal.json"

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-12">Terms & Disclaimer</h1>

        <div className="prose prose-invert max-w-none space-y-8 text-foreground/80">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Legal Disclaimer</h2>
            <div className="p-6 rounded-lg bg-muted/30 border border-border/40">
              <p>{legal.disclaimer}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Risk Warning</h2>
            <div className="p-6 rounded-lg bg-muted/30 border border-border/40">
              <p>{legal.riskWarning}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">General Terms</h2>
            <ul className="space-y-2 list-disc list-inside">
              <li>Users must be 18 years or older to use our services</li>
              <li>Users are responsible for verifying counterparties</li>
              <li>Open OTC is not liable for user errors or scams perpetrated by counterparties</li>
              <li>We reserve the right to refuse service to users who violate our policies</li>
              <li>All disputes are resolved based on provided evidence and transaction documentation</li>
              <li>We comply with applicable laws and regulations in all jurisdictions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>
            <p>
              Open OTC is provided on an "as-is" basis. We make no warranties, express or implied, regarding the
              service. To the fullest extent permitted by law, Open OTC shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon
              posting. Your continued use of the service constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Contact</h2>
            <p>For questions about these terms, please contact us at contact@openotc.example</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
