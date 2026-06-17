'use client'

import { useState } from 'react'
// import SectionTitle from '../ui/SectionTitle'
import SectionTitle from '@/ui/SectionTitle'

const faqs = [
  {
    question: 'Do you provide installation services?',
    answer:
      'Yes, TalhaTraders provides professional installation services for solar systems, inverters, batteries and related equipment. Our trained technicians handle everything from wiring to commissioning.',
  },
  {
    question: 'Can I request a specific brand?',
    answer:
      'Absolutely. Customers can inquire about their preferred brands through WhatsApp. We carry multiple brands and can also source specific products on request.',
  },
  {
    question: 'Do you provide products for commercial projects?',
    answer:
      'Yes, we serve residential, commercial and industrial customers. Whether it\'s a home solar setup or a large commercial installation, we have the right products and team to deliver.',
  },
  {
    question: 'How do I get a quotation?',
    answer:
      'Contact us directly through WhatsApp and our team will assist you promptly. Share your requirements and we\'ll provide a custom quote with clear pricing.',
  },
  {
    question: 'What warranty do your products come with?',
    answer:
      'Warranty terms vary by product and brand. We provide full warranty details at the time of purchase and assist with claims throughout the coverage period.',
  },
]

export default function ProductsFAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Common questions about our products, brands and services."
          center
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${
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
                    openIndex === i ? 'bg-[#B47A00] text-white rotate-45' : 'bg-[#F7F8FA] text-[#B47A00]'
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-48' : 'max-h-0'}`}>
                <p className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}