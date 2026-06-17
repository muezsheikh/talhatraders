import Link from 'next/link'
import Image from 'next/image'

const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%20would%20like%20to%20get%20a%20product%20quote%20from%20TalhaTraders.`

const collageImages = [
  { src: '/images/prods/solar-panels.jpg', alt: 'Solar Panels', rotate: '-rotate-3', z: 'z-10', top: 'top-0 left-0' },
  { src: '/images/prods/lithium-batteries.jpg', alt: 'Lithium Batteries', rotate: 'rotate-2', z: 'z-20', top: 'top-8 left-24' },
  { src: '/images/prods/security-cameras.jpg', alt: 'Security Cameras', rotate: '-rotate-1', z: 'z-30', top: 'top-40 left-8' },
  { src: '/images/prods/inverter-panels.jpg', alt: 'Inverters', rotate: 'rotate-3', z: 'z-20', top: 'top-32 left-32' },
]

export default function ProductsHero() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-[#07102D] overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-[#B47A00] rounded-full blur-[130px] opacity-10" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-[#D89A00] rounded-full blur-[100px] opacity-8" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#B47A00]/15 border border-[#B47A00]/30 text-[#D89A00] text-xs font-bold px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D89A00] animate-pulse" />
              Premium Energy &amp; Security Products
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Explore Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B47A00] to-[#D89A00]">
                Complete Product
              </span>{' '}
              Range
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl">
              TalhaTraders offers reliable solar, electrical and security products for homes, businesses and industrial projects. Quality solutions backed by professional support and installation services.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5C] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-xl shadow-[#25D366]/30 hover:-translate-y-0.5"
              >
                <WhatsAppIcon />
                Get Quote on WhatsApp
              </a>
              <Link
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#B47A00]/50 hover:border-[#B47A00] text-white hover:text-[#D89A00] px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                Contact Us
              </Link>
            </div>

            {/* Quick stats */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              {[
                { value: '8+', label: 'Product Categories' },
                { value: '500+', label: 'Projects Completed' },
                { value: '∞', label: 'Brand Options' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-[#D89A00]">{s.value}</div>
                  <div className="text-white/40 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Product Collage */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[420px] h-[420px]">
              {/* Glow */}
              <div className="absolute inset-16 bg-[#B47A00]/20 rounded-full blur-3xl" />

              {/* Overlapping cards */}
              {collageImages.map((img, i) => (
                <div
                  key={img.alt}
                  className={`absolute ${img.top} ${img.z} ${img.rotate} w-44 h-36 rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl hover:scale-105 hover:z-40 transition-all duration-300`}
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="176px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07102D]/60 to-transparent" />
                  <span className="absolute bottom-2 left-3 text-white text-xs font-semibold">{img.alt}</span>
                </div>
              ))}

              {/* Center badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#B47A00] text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl whitespace-nowrap">
                8 Product Categories
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 50L1440 50L1440 25C1080 50 360 0 0 25L0 50Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}