// app/roof-size-calculator/page.tsx
// Public roof size calculator — no auth required.
// SEO target: "roof size calculator", "how big is my roof", "roof square footage estimator"

import type { Metadata } from 'next'
import RoofCalculatorClient from './client'

export const metadata: Metadata = {
  // Title/description aligned to the GSC queries this page already ranks for
  // ("free roof size calculator by address", "free satellite roof measurements")
  // — leads with "free", keeps "by address", and adds "satellite" to match the
  // measurement queries the old title ("Instant") missed.
  title: 'Free Roof Size Calculator — Satellite Roof Measurement by Address',
  description:
    'Free roof size calculator — enter your address for an instant satellite roof measurement. See your roof square footage, roofing squares and pitch in seconds. No drawing, ladder or measuring tape.',
  keywords: [
    'roof size calculator', 'how big is my roof', 'roof square footage calculator',
    'roof measurement tool', 'roofing squares calculator', 'roof area calculator',
    'free roof estimate', 'satellite roof measurement', 'roof measurement by address',
    'how many squares is my roof', 'roof replacement cost calculator',
  ],
  openGraph: {
    title: 'Free Roof Size Calculator — Satellite Roof Measurement by Address',
    description: 'Free roof size calculator — enter your address for an instant satellite roof measurement. See your roof square footage, roofing squares and pitch in seconds.',
    url: 'https://proguild.ai/roof-size-calculator',
    siteName: 'ProGuild',
    type: 'website',
  },
  alternates: { canonical: 'https://proguild.ai/roof-size-calculator' },
}

export default function RoofSizeCalculatorPage() {
  return (
    <>
      {/* SoftwareApplication schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Free Roof Size Calculator',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description: 'Instantly calculate your roof size by entering your address. Get square footage, roofing squares, and pitch — no drawing required.',
        url: 'https://proguild.ai/roof-size-calculator',
      })}} />

      {/* Organization schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'ProGuild',
        url: 'https://proguild.ai',
        description: 'ProGuild connects homeowners with licensed roofing contractors.',
        areaServed: { '@type': 'Country', name: 'United States' },
      })}} />

      {/* FAQ schema — enables rich results in Google */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: 'How accurate is the roof size calculator?',
            acceptedAnswer: { '@type': 'Answer', text: 'Our calculator uses satellite imagery analysis and is typically accurate within 5–10% of the actual roof area. For insurance claims, permits, or contractor estimates, a licensed roofer should verify on-site.' } },
          { '@type': 'Question', name: 'What is a roofing square?',
            acceptedAnswer: { '@type': 'Answer', text: 'A roofing square equals 100 square feet of roof area. Most single-family homes fall between 15 and 40 squares. Contractors use squares to estimate materials and labor costs.' } },
          { '@type': 'Question', name: 'What does roof pitch mean?',
            acceptedAnswer: { '@type': 'Answer', text: 'Roof pitch describes how steep your roof is, expressed as rise over run (e.g. 4/12). Steeper roofs cost more to replace.' } },
          { '@type': 'Question', name: 'Can I measure my roof without climbing it?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes — this tool calculates your roof size from satellite imagery. No ladder, no drone, no contractor visit required to get an estimate.' } },
          { '@type': 'Question', name: 'Does this work for tile or metal roofs?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. The calculator measures roof area regardless of roofing material — asphalt shingle, concrete tile, clay tile, or metal.' } },
          { '@type': 'Question', name: 'Is this tool free?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No sign-up or account required.' } },
        ],
      })}} />

      <RoofCalculatorClient />
    </>
  )
}
