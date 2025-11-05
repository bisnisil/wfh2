import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EscrowProfilesSection } from "@/components/escrow-profiles-section"

export default function Escrow() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <EscrowProfilesSection />
      </main>
      <Footer />
    </div>
  )
}
