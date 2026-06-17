import Image from 'next/image'
// import SectionTitle from '../ui/SectionTitle'
import SectionTitle from '@/ui/SectionTitle'

const categories = [
  {
    title: 'Solar Panels',
    description: 'High-efficiency solar panels suitable for residential, commercial and industrial energy systems.',
    image: '/images/prods/solar-panels.jpg',
    icon: '☀️',
  },
  {
    title: 'Inverters',
    description: 'Efficient inverter solutions for stable power management and solar energy conversion.',
    image: '/images/prods/inverter-panels.jpg',
    icon: '⚡',
  },
  {
    title: 'Lithium Batteries',
    description: 'Advanced battery technology delivering longer life, faster charging and improved efficiency.',
    image: '/images/prods/lithium-batteries.jpg',
    icon: '🔋',
  },
  {
    title: 'Tubular Batteries',
    description: 'Durable backup power solutions designed for dependable performance in any environment.',
    image: '/images/prods/tubular-batteries.jpg',
    icon: '🪫',
  },
  {
    title: 'Batteries',
    description: 'Reliable battery solutions for residential, commercial and industrial applications.',
    image: '/images/prods/batteries.jpg',
    icon: '🔌',
  },
  {
    title: 'TOMZN Breakers',
    description: 'Electrical protection devices engineered to enhance safety and system reliability.',
    image: '/images/prods/tomzn-breakers.jpg',
    icon: '🛡️',
  },
  {
    title: 'DVR Systems',
    description: 'Smart surveillance recording solutions for security and monitoring needs.',
    image: '/images/prods/dvr-systems.jpg',
    icon: '📼',
  },
  {
    title: 'Security Cameras',
    description: 'Modern HD surveillance cameras designed to protect homes, offices and businesses.',
    image: '/images/prods/security-cameras.jpg',
    icon: '📹',
  },
]

export default function ProductCategories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Product Categories"
          title="Our Product Categories"
          subtitle="Reliable products designed to power and protect your home or business."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.title} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ cat }) {
  return (
    <div className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative h-44 bg-gradient-to-br from-[#F7F8FA] to-[#EEF0F5] overflow-hidden">
        <Image
          src={cat.image}
          alt={cat.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-[#07102D]/0 group-hover:bg-[#07102D]/30 transition-all duration-300" />
        {/* Icon badge */}
        <div className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-lg shadow-md">
          {cat.icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="font-bold text-[#07102D] text-base mb-2 group-hover:text-[#B47A00] transition-colors duration-300">
          {cat.title}
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">{cat.description}</p>

        {/* Bottom accent line */}
        <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-[#B47A00] to-[#D89A00] group-hover:w-full transition-all duration-500 rounded-full" />
      </div>
    </div>
  )
}