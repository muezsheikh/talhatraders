'use client'

import { useState } from 'react'
// import SectionTitle from '../ui/SectionTitle'
import SectionTitle from "@/ui/SectionTitle"


const faqs = [
  {
    question: 'Do you provide complete solar installation?',
    answer: 'Yes, we provide complete solar installation services including consultation, site survey, product selection, professional setup and final system testing.',
  },
  {
    question: 'Do you provide maintenance services?',
    answer: 'Yes, we offer maintenance and support services after installation. This includes periodic inspections, cleaning, performance checks and fault diagnostics.',
  },
  {
    question: 'Can businesses hire your installation team?',
    answer: 'Yes, we provide solutions for residential, commercial and industrial projects. We handle everything from small home setups to large commercial solar arrays.',
  },
  {
    question: 'How can I request a site survey?',
    answer: 'Contact us through WhatsApp and our team will guide you through the process. We\'ll schedule a convenient time to visit your location and assess installation requirements.',
  },
  {
    question: 'How long does a typical solar installation take?',
    answer: 'A standard residential solar installation typically takes 1–2 days depending on system size. Commercial projects may take longer. We\'ll give you a clear timeline during consultation.',
  },
]

export default function ServicesFAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Common questions about our installation services and how we work."
          center
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${open === i ? 'border-[#B47A00]/40 shadow-md' : 'border-gray-100 shadow-sm'}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="text-[#07102D] font-semibold text-base">{faq.question}</span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${open === i ? 'bg-[#B47A00] text-white rotate-45' : 'bg-[#F7F8FA] text-[#B47A00]'}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-48' : 'max-h-0'}`}>
                <p className="px-6 pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}