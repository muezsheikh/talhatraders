import SectionTitle from '../ui/SectionTitle'

const features = [
  {
    icon: '✅',
    title: 'Quality Products',
    description: 'We source only verified, high-performance products that meet industry standards and last for years.',
  },
  {
    icon: '🏷️',
    title: 'Multiple Brands Available',
    description: 'Choose from a wide range of trusted brands. We help you find the right product for your budget.',
  },
  {
    icon: '👷',
    title: 'Expert Installation Team',
    description: 'Our trained technicians handle every installation with precision — safely and on time.',
  },
  {
    icon: '💰',
    title: 'Affordable Solutions',
    description: 'Competitive pricing without compromising on quality. Get the best value for your investment.',
  },
  {
    icon: '📞',
    title: 'Customer Support',
    description: "We're available on WhatsApp for queries, follow-ups and after-sales support whenever you need.",
  },
  {
    icon: '🚀',
    title: 'Fast Turnaround',
    description: "Quick quotation and efficient installation scheduling so you're powered up without long waits.",
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <SectionTitle
              eyebrow="Why TalhaTraders"
              title="Why Choose TalhaTraders"
              subtitle="We combine quality products, expert installation and genuine customer care to deliver energy solutions you can rely on."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group flex gap-4 p-4 rounded-2xl hover:bg-[#F7F8FA] transition-colors duration-300"
                >
                  <div className="w-11 h-11 bg-[#B47A00]/10 rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:bg-[#B47A00]/20 transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-[#07102D] font-bold text-sm mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#07102D] to-[#0D1F4A] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#B47A00]/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D89A00]/10 rounded-full blur-2xl" />

              <div className="relative z-10">
                <div className="text-[#B47A00] font-semibold text-sm tracking-widest uppercase mb-4">
                  Our Promise
                </div>
                <h3 className="text-3xl font-bold mb-6 leading-tight">
                  Trusted Energy Solutions for Pakistan
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  We provide products from different trusted brands according to customer requirements. Our focus is on reliability, transparency and long-term customer satisfaction.
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { value: '500+', label: 'Happy Clients' },
                    { value: '8+', label: 'Categories' },
                    { value: '5★', label: 'Rated Service' },
                  ].map((m) => (
                    <div key={m.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <div className="text-[#D89A00] font-bold text-2xl">{m.value}</div>
                      <div className="text-white/50 text-xs mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/923001234567?text=Hello%2C%20I%20want%20to%20know%20more%20about%20TalhaTraders."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#B47A00] hover:bg-[#D89A00] text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg"
                >
                  Talk to an Expert
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}