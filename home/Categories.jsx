import SectionTitle from '../ui/SectionTitle'

const categories = [
  {
    icon: '☀️',
    title: 'Solar Solutions',
    description: 'Efficient solar panels and complete solar setups for homes, offices and commercial projects.',
    color: 'from-amber-500/10 to-yellow-500/5',
    border: 'border-amber-500/20',
    iconBg: 'bg-amber-500/15',
  },
  {
    icon: '🔋',
    title: 'Power Backup',
    description: 'Reliable lithium and tubular batteries paired with inverter systems for uninterrupted power.',
    color: 'from-blue-500/10 to-cyan-500/5',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500/15',
  },
  {
    icon: '⚡',
    title: 'Electrical Equipment',
    description: 'TOMZN breakers and quality electrical components for safe installations.',
    color: 'from-[#B47A00]/10 to-[#D89A00]/5',
    border: 'border-[#B47A00]/20',
    iconBg: 'bg-[#B47A00]/15',
  },
  {
    icon: '📹',
    title: 'Security Systems',
    description: 'HD CCTV cameras and DVR systems for complete surveillance of your home or business.',
    color: 'from-slate-500/10 to-gray-500/5',
    border: 'border-slate-500/20',
    iconBg: 'bg-slate-500/15',
  },
]

export default function Categories() {
  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Categories"
          title="Solutions for Every Need"
          subtitle="Browse our product categories and find the right solution for your home or business."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className={`group relative bg-gradient-to-br ${cat.color} border ${cat.border} rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden`}
            >
              {/* Background decoration */}
              <div className="absolute -bottom-6 -right-6 text-8xl opacity-5 select-none pointer-events-none group-hover:opacity-10 transition-opacity duration-300">
                {cat.icon}
              </div>

              <div className={`w-14 h-14 ${cat.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-5`}>
                {cat.icon}
              </div>
              <h3 className="text-[#07102D] font-bold text-lg mb-3">{cat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{cat.description}</p>

              <div className="mt-5 flex items-center gap-1.5 text-[#B47A00] text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                View Products
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}