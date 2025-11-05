"use client"

import { Mail, MessageCircle, Wallet } from "lucide-react"
import escrowProfiles from "@/data/escrow-profiles.json"

export function EscrowProfilesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Available Escrow Providers</h2>
          <p className="text-lg text-foreground/60">
            Connect with our verified escrow providers who facilitate secure transactions across the community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {escrowProfiles.profiles.map((profile, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-border/40 bg-card hover:bg-card/80 transition-colors"
            >
              <h3 className="text-xl font-bold mb-2">{profile.name}</h3>
              <p className="text-foreground/70 mb-4">{profile.description}</p>
              <div className="space-y-2">
                {profile.contactType === "telegram" && (
                  <a
                    href={profile.contactLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors w-full justify-center"
                  >
                    <MessageCircle size={18} />
                    Contact on Telegram
                  </a>
                )}
                {profile.contactType === "email" && (
                  <a
                    href={`mailto:${profile.contactLink}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors w-full justify-center"
                  >
                    <Mail size={18} />
                    Email: {profile.contactLink}
                  </a>
                )}
                {profile.contactType === "wallet" && (
                  <div className="px-4 py-2 rounded-lg bg-muted/50 border border-border/40 flex items-center gap-2">
                    <Wallet size={18} className="text-accent flex-shrink-0" />
                    <span className="text-sm break-all">{profile.contactLink}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {escrowProfiles.profiles.length === 0 && (
          <div className="text-center py-12 text-foreground/60">
            <p>No escrow providers available at the moment. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  )
}
