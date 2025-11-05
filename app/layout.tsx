import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Open OTC — Secure Escrow for Peer-to-Peer Crypto Trades",
  description:
    "Open OTC is a trust-friendly, community-driven crypto escrow service presented by Airdrop WFH. We enable safe and transparent peer-to-peer transactions worldwide with priority handling for verified members.",
  generator: "v0.app",
  openGraph: {
    title: "Open OTC — Secure Escrow for Peer-to-Peer Crypto Trades",
    description: "Open OTC is a trust-friendly, community-driven crypto escrow service presented by Airdrop WFH.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${_geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
