import SectionTitle from '../ui/SectionTitle'

const trustPoints = [
  { icon: '🏭', label: 'Multiple Trusted Brands' },
  { icon: '🔒', label: 'Quality Verified Products' },
  { icon: '📦', label: 'All Categories In Stock' },
  { icon: '🤝', label: 'Brand-Flexible Sourcing' },
]

export default function BrandTrust() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Brand Trust"
          title="Trusted Energy Solutions"
          subtitle="We provide products from different trusted brands according to customer requirements — so you always get exactly what you need."
          center
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {trustPoints.map((point) => (
            <div
              key={point.label}
              className="flex flex-col items-center gap-3 bg-[#F7F8FA] border border-gray-100 rounded-2xl p-6 text-center hover:border-[#B47A00]/30 hover:bg-[#B47A00]/5 transition-all duration-300"
            >
              <span className="text-3xl">{point.icon}</span>
              <span className="text-[#07102D] font-semibold text-sm">{point.label}</span>
            </div>
          ))}
        </div>

        {/* Brand logos placeholder strip */}
        <div className="bg-[#F7F8FA] rounded-2xl px-8 py-6 flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {['TOMZN', 'Axpert', 'Must', 'Hikvision', 'Dahua', 'Volta', 'Phoenix'].map((brand) => (
            <span
              key={brand}
              className="text-gray-400 font-bold text-sm md:text-base tracking-widest uppercase hover:text-[#B47A00] transition-colors duration-300"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}