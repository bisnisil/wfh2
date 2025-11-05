"use client"

import { useState, useMemo } from "react"
import Head from "next/head"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Search, ChevronLeft, ChevronRight, AlertCircle } from "lucide-react"
import scamList from "@/data/scam-list.json"
import seoData from "@/data/seo.json"

export default function ScamDatabase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  const filteredScams = useMemo(() => {
    if (!searchTerm) return scamList

    return scamList.filter(
      (scam) =>
        scam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scam.wallet.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [searchTerm])

  const totalPages = Math.ceil(filteredScams.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredScams.slice(startIndex, endIndex)

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handleItemsPerPageChange = (value: string) => {
    setItemsPerPage(Number(value))
    setCurrentPage(1)
  }

  const sampleScams = scamList.slice(0, 3)
  const currentDate = new Date().toISOString().split("T")[0]

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://openotc.io",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Scam Database",
        item: "https://openotc.io/scam-database",
      },
    ],
  }

  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: seoData.scamDatabase.title,
    description: seoData.scamDatabase.description,
    creator: {
      "@type": "Organization",
      name: seoData.scamDatabase.creator,
    },
    license: seoData.scamDatabase.license,
    keywords: seoData.scamDatabase.keywords,
    url: seoData.scamDatabase.canonical,
    dateModified: currentDate,
    totalItemCount: scamList.length,
    hasPart: sampleScams.map((scam) => ({
      "@type": "Dataset",
      name: scam.name,
      description: `${scam.reason} - Severity: ${scam.severity}`,
      identifier: scam.wallet,
      datePublished: scam.reportedDate,
    })),
  }

  const severityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-destructive/20 text-destructive"
      case "medium":
        return "bg-accent/20 text-accent"
      default:
        return "bg-muted text-foreground/60"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Head>
        <title>{seoData.scamDatabase.title}</title>
        <meta name="description" content={seoData.scamDatabase.description} />
        <meta name="keywords" content={seoData.scamDatabase.keywords} />
        <meta name="robots" content={seoData.scamDatabase.robots} />
        <meta property="og:title" content={seoData.scamDatabase.ogTitle} />
        <meta property="og:description" content={seoData.scamDatabase.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={seoData.scamDatabase.ogImage} />
        <meta property="og:url" content={seoData.scamDatabase.canonical} />
        <meta name="twitter:card" content={seoData.scamDatabase.twitterCard} />
        <meta name="twitter:title" content={seoData.scamDatabase.ogTitle} />
        <meta name="twitter:description" content={seoData.scamDatabase.ogDescription} />
        <meta name="twitter:image" content={seoData.scamDatabase.ogImage} />
        <link rel="canonical" href={seoData.scamDatabase.canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }} />
      </Head>

      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-4">Community Scam Database</h1>
        <p className="text-lg text-foreground/70 mb-8">
          Stay safe. Review reported scammers and bad actors in the crypto trading community.
        </p>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-3 text-foreground/40" size={20} />
          <input
            type="text"
            placeholder="Search by name or wallet address..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-border/40 bg-muted/30 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>

        <div className="rounded-lg border border-border/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-muted/50">
                  <th className="px-6 py-4 text-left font-semibold">Name/Alias</th>
                  <th className="px-6 py-4 text-left font-semibold">Wallet Address</th>
                  <th className="px-6 py-4 text-left font-semibold">Reason</th>
                  <th className="px-6 py-4 text-left font-semibold">Reported Date</th>
                  <th className="px-6 py-4 text-left font-semibold">Severity</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((scam) => (
                  <tr key={scam.id} className="border-b border-border/40 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium">{scam.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-foreground/60 break-all">{scam.wallet}</td>
                    <td className="px-6 py-4 text-foreground/80">{scam.reason}</td>
                    <td className="px-6 py-4 text-foreground/60">{scam.reportedDate}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${severityColor(scam.severity)}`}
                      >
                        {scam.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredScams.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground/60">No results found for your search.</p>
          </div>
        )}

        {filteredScams.length > 10 && (
          <div className="mt-8 space-y-4">
            {/* Pagination controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={handlePreviousPage}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>
                <span className="text-sm text-foreground/70">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/40 hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Items per page selector */}
              <div className="flex items-center gap-3">
                <label htmlFor="itemsPerPage" className="text-sm text-foreground/70">
                  Items per page:
                </label>
                <select
                  id="itemsPerPage"
                  value={itemsPerPage}
                  onChange={(e) => handleItemsPerPageChange(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-border/40 bg-muted/30 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
            </div>

            {/* Entries counter */}
            <p className="text-sm text-foreground/60 text-center">
              Showing {Math.min(startIndex + 1, filteredScams.length)}–{Math.min(endIndex, filteredScams.length)} of{" "}
              {filteredScams.length} entries
            </p>
          </div>
        )}

        <div className="mt-8 p-6 rounded-lg bg-muted/30 border border-border/40">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="text-accent flex-shrink-0" size={20} />
            <h3 className="font-bold">Report a Scammer</h3>
          </div>
          <p className="text-foreground/80 mb-4">
            If you've encountered a scammer or suspicious trader, please reach out to us with documented evidence.
          </p>
          <a
            href="https://t.me/openOTC?direct"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors"
          >
            Report Now
          </a>
          <div className="mt-4 p-4 rounded-lg bg-yellow-500/15 border border-yellow-600/30 text-yellow-700 dark:text-yellow-500/90">
            <p className="text-sm">
              ⚠️ Please make sure you have joined the Open OTC Telegram channel first. Reporting scams is free. Remember:
              we cannot recover lost funds — we only help list verified bad actors to protect others.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
