const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%27m%20ready%20to%20start%20my%20solar%20project.%20Please%20help%20me%20get%20started.`

export default function ServicesFinalCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-[#07102D] rounded-3xl overflow-hidden px-8 md:px-16 py-16 md:py-20 text-center">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)',
                backgroundSize: '50px 50px',
              }}
            />
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#B47A00] rounded-full blur-[120px] opacity-12" />
            <div className="absolute bottom-0 right-1/4 w-56 h-56 bg-[#D89A00] rounded-full blur-[100px] opacity-8" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#B47A00]/20 border border-[#B47A00]/40 text-[#D89A00] text-xs font-bold px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D89A00] animate-pulse" />
              Talk to Our Experts
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Ready To Start Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B47A00] to-[#D89A00]">
                Solar Project?
              </span>
            </h2>

            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              Speak with our experts today and get professional guidance for your installation requirements — residential, commercial or industrial.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#B47A00] hover:bg-[#D89A00] text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-2xl shadow-[#B47A00]/30 hover:shadow-[#B47A00]/50 hover:-translate-y-1"
              >
                <WAIcon />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+923001234567"
                className="inline-flex items-center justify-center gap-3 border-2 border-white/20 hover:border-[#B47A00] text-white hover:text-[#D89A00] px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:-translate-y-1"
              >
                <PhoneIcon />
                Call Directly
              </a>
            </div>

            {/* Trust row */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: '📍', text: 'Lahore, Pakistan' },
                { icon: '⚡', text: 'Fast Response' },
                { icon: '🔧', text: 'Expert Technicians' },
                { icon: '✅', text: 'Quality Guaranteed' },
              ].map((item) => (
                <div key={item.text} className="flex flex-col items-center gap-2 bg-white/5 border border-white/10 rounded-2xl py-4 px-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-white/50 text-xs font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WAIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  )
}