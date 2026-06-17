import Link from 'next/link'

const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%20would%20like%20to%20get%20a%20quote%20from%20TalhaTraders.`

const stats = [
  { value: '500+', label: 'Installations Done' },
  { value: '8+', label: 'Product Categories' },
  { value: '100%', label: 'Customer Satisfaction' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#07102D]">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#B47A00] rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#D89A00] rounded-full blur-[100px] opacity-8" />
        {/* Diagonal accent bar */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#B47A00]/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-[#B47A00]/15 border border-[#B47A00]/30 text-[#D89A00] text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D89A00] animate-pulse" />
              Pakistan&apos;s Trusted Energy Partner
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Power Your Future{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B47A00] to-[#D89A00]">
                With Reliable
              </span>{' '}
              Energy Solutions
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
              TalhaTraders provides premium solar products, batteries, electrical equipment and security solutions with professional installation services across Lahore & Pakistan.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5C] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:-translate-y-0.5"
              >
                <WhatsAppIcon />
                Get Quote on WhatsApp
              </a>
              <Link
                href="#products"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#B47A00]/60 hover:border-[#B47A00] text-white hover:text-[#D89A00] px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Products
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-[#D89A00]">{stat.value}</div>
                  <div className="text-white/50 text-sm mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual Card Stack */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Central glow */}
              <div className="absolute inset-8 bg-[#B47A00]/20 rounded-3xl blur-2xl" />

              {/* Main card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0D1F4A] to-[#07102D] rounded-3xl border border-[#B47A00]/20 p-8 flex flex-col justify-between shadow-2xl">
                {/* Top row of icons */}
                <div className="grid grid-cols-2 gap-4">
                  {heroCards.map((card) => (
                    <div
                      key={card.label}
                      className="bg-[#B47A00]/10 border border-[#B47A00]/20 rounded-2xl p-4 flex items-center gap-3 hover:bg-[#B47A00]/20 transition-colors duration-300"
                    >
                      <div className="w-10 h-10 bg-[#B47A00] rounded-xl flex items-center justify-center text-white text-xl shrink-0">
                        {card.icon}
                      </div>
                      <div>
                        <div className="text-white text-sm font-semibold">{card.label}</div>
                        <div className="text-white/40 text-xs">{card.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom banner */}
                <div className="bg-gradient-to-r from-[#B47A00] to-[#D89A00] rounded-2xl p-5 text-white">
                  <div className="font-bold text-lg mb-1">Complete Energy Solutions</div>
                  <div className="text-white/80 text-sm">Solar · Backup · Security</div>
                  <div className="mt-3 flex items-center gap-1.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                    <span className="text-white/80 text-sm ml-1">Trusted by 500+ customers</span>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#B47A00] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl">
                ✓ Professional Install
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#07102D] border border-[#B47A00]/40 text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl">
                📍 Lahore, Pakistan
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 30C1080 60 360 0 0 30L0 60Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}

const heroCards = [
  { icon: '☀️', label: 'Solar Panels', sub: 'High Efficiency' },
  { icon: '🔋', label: 'Batteries', sub: 'Lithium & Tubular' },
  { icon: '⚡', label: 'Inverters', sub: 'Pure Sine Wave' },
  { icon: '📹', label: 'Security', sub: 'CCTV & DVR' },
]

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}