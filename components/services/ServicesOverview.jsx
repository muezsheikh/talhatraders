import SectionTitle from "@/ui/SectionTitle"

const overview = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.71.71m12.02 12.02l.71.71M3 12h1m16 0h1M4.93 19.07l.71-.71M18.36 5.64l.71-.71" />
        <circle cx="12" cy="12" r="4" strokeLinecap="round" />
      </svg>
    ),
    title: 'Solar System Installation',
    description: 'Complete solar system installation for residential, commercial and industrial projects — from mounting to commissioning.',
    stat: '500+ installs',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Inverter Setup',
    description: 'Professional inverter installation and configuration for maximum efficiency and seamless power management.',
    stat: 'All brands',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <rect x="2" y="7" width="20" height="14" rx="2" strokeLinecap="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" strokeLinecap="round" />
        <line x1="10" y1="14" x2="14" y2="14" strokeLinecap="round" />
      </svg>
    ),
    title: 'Battery Installation',
    description: 'Safe and reliable battery setup for backup power systems including lithium and tubular battery banks.',
    stat: 'Lithium & Tubular',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Maintenance Support',
    description: 'Regular inspections, troubleshooting and maintenance services to keep your system running at peak performance.',
    stat: 'Ongoing support',
  },
]

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="What We Do"
          title="What We Do"
          subtitle="Professional services designed to deliver efficient and reliable energy solutions for every customer."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {overview.map((item) => (
            <div
              key={item.title}
              className="group relative bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#B47A00] to-[#D89A00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-14 h-14 bg-[#B47A00]/10 group-hover:bg-[#B47A00]/20 rounded-2xl flex items-center justify-center text-[#B47A00] mb-5 transition-colors duration-300">
                {item.icon}
              </div>

              <h2 className="text-[#07102D] font-bold text-base mb-3">{item.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{item.description}</p>

              <div className="inline-flex items-center gap-1.5 bg-[#B47A00]/8 text-[#B47A00] text-xs font-semibold px-3 py-1.5 rounded-full">
                <span className="w-1 h-1 rounded-full bg-[#B47A00]" />
                {item.stat}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}