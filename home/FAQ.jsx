'use client'

import { useState } from 'react'
import SectionTitle from '../ui/SectionTitle'

const faqs = [
  {
    question: 'Do you provide installation services?',
    answer:
      'Yes, we provide complete solar installation services including panel mounting, inverter setup, battery installation and full system wiring. Our trained technicians handle everything from start to finish.',
  },
  {
    question: 'Can customers choose their preferred brands?',
    answer:
      'Absolutely. We carry products from multiple trusted brands and can source specific brands on request. Our team will guide you to the best option based on your requirements and budget.',
  },
  {
    question: 'How can I order or get a quote?',
    answer:
      'Simply contact us through WhatsApp for product details and a custom quotation. We respond quickly and provide clear pricing with no hidden costs.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We primarily serve Lahore and surrounding areas. For large commercial projects, we can arrange installation in other cities across Pakistan. Contact us to discuss your location.',
  },
  {
    question: 'Do you offer after-sales support?',
    answer:
      'Yes, we provide ongoing customer support after every installation. Reach out to us on WhatsApp any time for troubleshooting, maintenance advice or follow-up service.',
  },
  {
    question: 'What is the warranty on your products?',
    answer:
      'Warranty terms vary by product and brand. We clearly communicate warranty details at the time of purchase and assist with any warranty claims throughout the coverage period.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before getting started with TalhaTraders."
          center
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === i ? 'border-[#B47A00]/40 shadow-md' : 'border-gray-100 shadow-sm'
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-[#07102D] font-semibold text-base">{faq.question}</span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    openIndex === i
                      ? 'bg-[#B47A00] text-white rotate-45'
                      : 'bg-[#F7F8FA] text-[#B47A00]'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}