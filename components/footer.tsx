import Link from "next/link"
import config from "@/data/site-config.json"
import { MessageCircle, Users, X } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold">⊕</span>
              </div>
              <span className="font-bold">{config.siteTitle}</span>
            </div>
            <p className="text-sm text-foreground/60">Secure escrow for peer-to-peer crypto trades</p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-foreground/60 hover:text-foreground">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/60 hover:text-foreground">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-foreground/60 hover:text-foreground">
                  Terms & Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Community</h4>
            <div className="flex gap-4">
              <a
                href={config.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-accent transition-colors"
                title="Telegram Channel"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href={config.social.telegramGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-accent transition-colors"
                title="Group Trade"
              >
                <Users size={20} />
              </a>
              <a
                href={config.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-accent transition-colors"
                title="X (formerly Twitter)"
              >
                <X size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">© 2025 {config.siteTitle}. All rights reserved.</p>
          <p className="text-sm text-foreground/60">Powered by {config.poweredBy}</p>
        </div>
      </div>
    </footer>
  )
}
