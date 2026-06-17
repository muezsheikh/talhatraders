import Image from 'next/image'
import SectionTitle from "@/ui/SectionTitle"

const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%27d%20like%20to%20inquire%20about%20your%20installation%20services.`

const services = [
  {
    title: 'Solar Panel Installation',
    description: 'End-to-end solar panel installation services ensuring optimal energy production and system performance for your property.',
    image: '/images/prods/solar-panels.jpg',
    icon: '☀️',
    features: ['Roof & ground mount', 'DC wiring & combiner', 'System commissioning'],
  },
  {
    title: 'Inverter Configuration',
    description: 'Expert setup and configuration of inverter systems for smooth, efficient operation and maximum power yield.',
    image: '/images/prods/inverter-panels.jpg',
    icon: '⚡',
    features: ['Hybrid & off-grid', 'Load balancing', 'Remote monitoring setup'],
  },
  {
    title: 'Battery Backup Solutions',
    description: 'Installation of lithium and tubular battery systems for dependable backup power when you need it most.',
    image: '/images/prods/lithium-batteries.jpg',
    icon: '🔋',
    features: ['Battery bank wiring', 'BMS configuration', 'Capacity planning'],
  },
  {
    title: 'Electrical Protection Setup',
    description: 'Installation of TOMZN breakers and electrical safety components to protect your entire system.',
    image: '/images/prods/tomzn-breakers.jpg',
    icon: '🛡️',
    features: ['MCB & RCCB fitment', 'Panel board setup', 'Earthing & bonding'],
  },
  {
    title: 'Security System Installation',
    description: 'Professional setup of DVR systems and security cameras for complete, reliable surveillance coverage.',
    image: '/images/prods/security-cameras.jpg',
    icon: '📹',
    features: ['HD camera mounting', 'DVR configuration', 'Remote access setup'],
  },
  {
    title: 'Preventive Maintenance',
    description: 'Scheduled inspections and support services to maintain peak system performance and extend equipment life.',
    image: '/images/prods/dvr-systems.jpg',
    icon: '🔧',
    features: ['Panel cleaning', 'Performance check', 'Fault diagnostics'],
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Services"
          title="Our Professional Services"
          subtitle="Every service is handled by trained technicians with the right tools and experience."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service }) {
  const waUrl = `${WHATSAPP_URL.replace('your%20installation%20services', encodeURIComponent(service.title))}`

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#F7F8FA] to-[#EEF0F5]">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07102D]/60 via-transparent to-transparent" />
        {/* Icon badge */}
        <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl shadow-md">
          {service.icon}
        </div>
        {/* Title overlay */}
        <div className="absolute bottom-4 left-4">
          <h2 className="text-white font-bold text-base leading-tight">{service.title}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>

        {/* Feature list */}
        <ul className="space-y-2 mb-6 flex-1">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[#07102D] text-sm">
              <span className="w-4 h-4 rounded-full bg-[#B47A00]/15 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-2.5 h-2.5 text-[#B47A00]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              {f}
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[#07102D] hover:bg-[#B47A00] text-white text-sm font-semibold py-3 rounded-xl transition-all duration-300"
        >
          <WhatsAppIcon />
          Inquire About This Service
        </a>
      </div>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}