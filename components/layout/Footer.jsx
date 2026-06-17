import Link from 'next/link'
import Image from 'next/image'

const WHATSAPP_NUMBER = '923001234567'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const products = [
  'Solar Panels',
  'Inverter Panels',
  'Lithium Batteries',
  'Tubular Batteries',
  'TOMZN Breakers',
  'DVR Systems',
  'Security Cameras',
]

export default function Footer() {
  return (
    <footer className="bg-[#07102D] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10">
                <Image src="/images/logo.png" alt="TalhaTraders Logo" fill className="object-contain" />
              </div>
              <span className="font-bold text-xl">
                Talha<span className="text-[#B47A00]">Traders</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              TalhaTraders provides reliable solar, electrical and security solutions with professional installation services across Pakistan.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5C] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
            >
              <WhatsAppIcon /> Chat with Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-[#B47A00] uppercase tracking-widest text-xs mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#D89A00] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B47A00] group-hover:bg-[#D89A00] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-[#B47A00] uppercase tracking-widest text-xs mb-5">Our Products</h3>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <span className="text-white/60 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B47A00]" />
                    {product}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-[#B47A00] uppercase tracking-widest text-xs mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <PhoneIcon />
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Phone / WhatsApp</p>
                  <a href="tel:+923001234567" className="text-white/80 hover:text-[#D89A00] text-sm transition-colors">
                    +92 300 1234567
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <EmailIcon />
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Email</p>
                  <a href="mailto:info@talhatraders.com" className="text-white/80 hover:text-[#D89A00] text-sm transition-colors">
                    info@talhatraders.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <LocationIcon />
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Address</p>
                  <p className="text-white/80 text-sm">Main Boulevard Lahore, Pakistan</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} TalhaTraders. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Solar Panels · Batteries · Inverters · Security Systems · Lahore, Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <div className="w-8 h-8 rounded-lg bg-[#B47A00]/20 flex items-center justify-center shrink-0 mt-0.5">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#B47A00]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    </div>
  )
}

function EmailIcon() {
  return (
    <div className="w-8 h-8 rounded-lg bg-[#B47A00]/20 flex items-center justify-center shrink-0 mt-0.5">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#B47A00]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    </div>
  )
}

function LocationIcon() {
  return (
    <div className="w-8 h-8 rounded-lg bg-[#B47A00]/20 flex items-center justify-center shrink-0 mt-0.5">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#B47A00]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    </div>
  )
}