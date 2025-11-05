"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import config from "@/data/site-config.json"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // For now, open email client
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    window.location.href = `mailto:${config.social.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-lg text-foreground/70 mb-12">
          Have questions? We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border/40 bg-muted/30 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border/40 bg-muted/30 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border/40 bg-muted/30 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50"
              placeholder="What is this about?"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-2 rounded-lg border border-border/40 bg-muted/30 text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
              placeholder="Your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
          >
            Send Message
          </button>
        </form>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg border border-border/40 bg-muted/30 text-center">
            <h3 className="font-bold mb-2">X (formerly Twitter)</h3>
            <a
              href={config.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              @AirdropWFH
            </a>
          </div>
          <div className="p-6 rounded-lg border border-border/40 bg-muted/30 text-center">
            <h3 className="font-bold mb-2">Telegram</h3>
            <a
              href="https://t.me/openOTC?direct"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Open OTC Group
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
