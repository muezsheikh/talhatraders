import Link from 'next/link'
import Image from 'next/image'

const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%27d%20like%20a%20free%20consultation%20for%20solar%20installation.`

const collageItems = [
  { src: '/images/prods/solar-panels.jpg', alt: 'Solar Panel Installation', cls: 'top-0 left-0 w-48 h-36 rotate-[-3deg] z-10' },
  { src: '/images/prods/inverter-panels.jpg', alt: 'Inverter Setup', cls: 'top-6 left-36 w-44 h-32 rotate-[2deg] z-20' },
  { src: '/images/prods/lithium-batteries.jpg', alt: 'Battery Installation', cls: 'top-44 left-4 w-44 h-36 rotate-[1deg] z-20' },
  { src: '/images/prods/security-cameras.jpg', alt: 'Security Installation', cls: 'top-36 left-40 w-40 h-32 rotate-[-2deg] z-30' },
]

export default function ServicesHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-[#07102D] overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-[#B47A00] rounded-full blur-[140px] opacity-10" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-[#D89A00] rounded-full blur-[100px] opacity-8" />
        {/* Diagonal accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#B47A00]/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#B47A00]/15 border border-[#B47A00]/30 text-[#D89A00] text-xs font-bold px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D89A00] animate-pulse" />
              Professional Installation Services
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Complete Solar &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B47A00] to-[#D89A00]">
                Energy Installation
              </span>{' '}
              Solutions
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
              From planning and consultation to installation and maintenance, TalhaTraders provides reliable energy solutions for homes, businesses and industrial facilities across Pakistan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#B47A00] hover:bg-[#D89A00] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-xl shadow-[#B47A00]/30 hover:-translate-y-0.5"
              >
                <PhoneIcon />
                Get Free Consultation
              </a>
              <Link
                href="#process"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-[#B47A00] text-white hover:text-[#D89A00] px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                See How We Work
                <ArrowIcon />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap gap-4">
              {['✓ Expert Technicians', '✓ Residential & Commercial', '✓ After-Sales Support'].map((b) => (
                <span key={b} className="text-white/50 text-sm bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Collage */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[420px] h-[420px]">
              <div className="absolute inset-12 bg-[#B47A00]/20 rounded-full blur-3xl" />
              {collageItems.map((item) => (
                <div
                  key={item.alt}
                  className={`absolute ${item.cls} rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl hover:scale-105 hover:z-40 transition-all duration-300`}
                >
                  <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="192px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07102D]/70 to-transparent" />
                  <span className="absolute bottom-2 left-3 text-white text-xs font-semibold leading-tight">{item.alt}</span>
                </div>
              ))}
              {/* Center label */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#B47A00] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl whitespace-nowrap">
                6 Service Types
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 50L1440 50L1440 25C1080 50 360 0 0 25L0 50Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}