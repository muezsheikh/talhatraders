import SectionTitle from '../ui/SectionTitle'

const services = [
  {
    icon: '🔧',
    title: 'Solar Installation',
    description:
      'Complete on-site solar panel installation by our expert team — from mounting to wiring and commissioning.',
  },
  {
    icon: '⚡',
    title: 'Inverter Setup',
    description:
      'Professional inverter configuration, battery bank wiring and load testing for a seamless power backup system.',
  },
  {
    icon: '🔋',
    title: 'Battery Installation',
    description:
      'Safe and correct battery rack assembly, terminal connection and system integration for maximum battery life.',
  },
  {
    icon: '🛠️',
    title: 'Maintenance Support',
    description:
      'Ongoing support, system health checks and troubleshooting to keep your solar and backup system running at peak performance.',
  },
]

const steps = [
  { number: '01', label: 'Consultation', desc: 'Tell us your needs via WhatsApp' },
  { number: '02', label: 'Site Survey', desc: 'Our team visits your location' },
  { number: '03', label: 'Proposal', desc: 'Custom quote tailored to you' },
  { number: '04', label: 'Installation', desc: 'Professional setup & handover' },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#07102D] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#B47A00 1px, transparent 1px), linear-gradient(90deg, #B47A00 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#B47A00] rounded-full blur-[140px] opacity-8" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Services"
          title="Complete Solar Installation Services"
          subtitle="From product selection to complete installation, TalhaTraders provides professional solar setup solutions for homes, offices and commercial projects."
          center
          light
        />

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white/5 border border-white/10 hover:border-[#B47A00]/50 rounded-2xl p-7 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#B47A00]/20 rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:bg-[#B47A00]/30 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{service.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
          <h3 className="text-white font-bold text-2xl text-center mb-10">How It Works</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#B47A00]/40 to-transparent" />

            {steps.map((step) => (
              <div key={step.number} className="text-center relative">
                <div className="w-16 h-16 bg-[#B47A00] rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-[#B47A00]/30">
                  {step.number}
                </div>
                <div className="text-white font-semibold mb-1">{step.label}</div>
                <div className="text-white/50 text-sm">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}