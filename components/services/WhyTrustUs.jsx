import SectionTitle from "@/ui/SectionTitle"

const reasons = [
  { icon: '👷', title: 'Experienced Team', description: 'Our technicians are trained, experienced and equipped for solar, electrical and security installations.' },
  { icon: '🔩', title: 'Professional Installation', description: 'Every installation follows proper standards, safety protocols and manufacturer guidelines.' },
  { icon: '📞', title: 'Reliable Support', description: 'Available on WhatsApp for queries, troubleshooting and follow-up support after every project.' },
  { icon: '✅', title: 'Quality Products', description: 'We only install products we trust — sourced from verified brands with proven track records.' },
  { icon: '💰', title: 'Competitive Pricing', description: 'Transparent, fair pricing with no hidden costs. Best value for quality installation services.' },
  { icon: '⭐', title: 'Customer Satisfaction', description: 'Over 500 satisfied customers across Lahore and Pakistan trust TalhaTraders for their energy needs.' },
]

export default function WhyTrustUs() {
  return (
    <section className="py-24 bg-[#07102D] relative overflow-hidden">
      {/* Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#B47A00] rounded-full blur-[140px] opacity-8" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#D89A00] rounded-full blur-[100px] opacity-6" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Why Customers Trust Our Services"
          subtitle="We deliver installations that work — backed by genuine care for every customer."
          center
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group bg-white/5 border border-white/10 hover:border-[#B47A00]/50 rounded-2xl p-7 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#B47A00]/20 group-hover:bg-[#B47A00]/30 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-colors duration-300">
                {r.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-3">{r.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: '500+', label: 'Projects Completed' },
            { value: '6+', label: 'Service Types' },
            { value: '100%', label: 'Quality Assured' },
            { value: '24/7', label: 'WhatsApp Support' },
          ].map((s) => (
            <div key={s.label} className="text-center bg-white/5 border border-white/10 rounded-2xl py-6">
              <div className="text-3xl font-bold text-[#D89A00] mb-1">{s.value}</div>
              <div className="text-white/40 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}