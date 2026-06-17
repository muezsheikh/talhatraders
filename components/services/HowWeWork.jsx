import SectionTitle from "@/ui/SectionTitle"

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Discuss your project requirements, energy goals and budget with our team via WhatsApp or in person.',
    icon: '💬',
  },
  {
    number: '02',
    title: 'Site Survey',
    description: 'Our technicians visit your location to evaluate site conditions, roof structure and installation requirements.',
    icon: '📍',
  },
  {
    number: '03',
    title: 'Product Selection',
    description: 'We recommend the most suitable products and system configuration based on your needs and budget.',
    icon: '📋',
  },
  {
    number: '04',
    title: 'Installation',
    description: 'Professional installation by our experienced technicians using proper tools and safety standards.',
    icon: '🔧',
  },
  {
    number: '05',
    title: 'Testing',
    description: 'Complete system testing and quality assurance checks to ensure everything performs correctly.',
    icon: '✅',
  },
  {
    number: '06',
    title: 'Support',
    description: 'Ongoing customer support, maintenance assistance and troubleshooting whenever you need us.',
    icon: '📞',
  },
]

export default function HowWeWork() {
  return (
    <section id="process" className="py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Process"
          title="Our Installation Process"
          subtitle="A clear, professional process from first contact to final handover — so you always know what to expect."
          center
        />

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          {/* Connector line */}
          <div className="absolute top-16 left-[8.33%] right-[8.33%] h-px bg-gradient-to-r from-transparent via-[#B47A00]/40 to-transparent" />

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, i) => (
              <div key={step.number} className="flex flex-col items-center text-center group">
                {/* Step circle */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 bg-[#07102D] group-hover:bg-[#B47A00] rounded-full flex items-center justify-center text-white font-bold text-base shadow-lg transition-all duration-300 relative z-10">
                    {step.number}
                  </div>
                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-full bg-[#B47A00] blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                </div>

                <div className="text-2xl mb-3">{step.icon}</div>
                <h3 className="text-[#07102D] font-bold text-sm mb-2">{step.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile / tablet list */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex gap-5 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#B47A00]/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#07102D] rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                {step.number}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{step.icon}</span>
                  <h3 className="text-[#07102D] font-bold text-base">{step.title}</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 bg-[#07102D] rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg">Ready to start your project?</p>
            <p className="text-white/50 text-sm mt-1">Our team is available to help you get started today.</p>
          </div>
          <a
            href="https://wa.me/923001234567?text=Hello%2C%20I%27d%20like%20to%20start%20a%20solar%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B47A00] hover:bg-[#D89A00] text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-300 whitespace-nowrap shadow-lg"
          >
            <WAIcon />
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  )
}

function WAIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}