"use client"

import { useState } from "react"
import content from "@/data/content.json"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const steps = content.howItWorks.steps

  const handlePrevious = () => {
    setActiveStep((prev) => (prev === 0 ? steps.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveStep((prev) => (prev === steps.length - 1 ? 0 : prev + 1))
  }

  const currentStep = steps[activeStep]

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{content.howItWorks.title}</h2>
          <p className="text-lg text-foreground/60">{content.howItWorks.subtitle}</p>
        </div>

        <div className="mb-8">
          <div className="bg-muted/30 border border-border/40 rounded-lg p-8 md:p-12 text-center min-h-64 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-2xl mb-6 flex-shrink-0">
              {currentStep.number}
            </div>
            <h3 className="text-3xl font-bold mb-4">{currentStep.title}</h3>
            <p className="text-lg text-foreground/70 max-w-2xl">{currentStep.description}</p>
          </div>

          {/* Step indicators and navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrevious}
              className="p-2 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors"
              aria-label="Previous step"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-2">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    idx === activeStep ? "bg-accent" : "bg-border/40 hover:bg-border/60"
                  }`}
                  aria-label={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors"
              aria-label="Next step"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <p className="text-center text-sm text-foreground/60 mt-4">
            Step {activeStep + 1} of {steps.length}
          </p>
        </div>

        <div className="mt-16 p-8 rounded-lg bg-muted/30 border border-border/40">
          <h3 className="text-2xl font-bold mb-3">{content.howItWorks.disputeResolution.title}</h3>
          <p className="text-foreground/80 leading-relaxed">{content.howItWorks.disputeResolution.description}</p>
        </div>
      </div>
    </section>
  )
}
