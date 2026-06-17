// import SectionTitle from '../ui/SectionTitle'
import SectionTitle from "@/ui/SectionTitle"

const reasons = [
  {
    icon: '🏷️',
    title: 'Multiple Brands Available',
    description: 'We carry products across many trusted brands and can source specific brands on customer request.',
  },
  {
    icon: '✅',
    title: 'Quality Tested Products',
    description: 'Every product we stock is verified for performance, reliability and safety compliance.',
  },
  {
    icon: '📞',
    title: 'Professional Support',
    description: 'Our team is available via WhatsApp to guide you from product selection to after-sales support.',
  },
  {
    icon: '🔧',
    title: 'Installation Services',
    description: "We don't just sell — our expert technicians handle complete solar and security installations.",
  },
  {
    icon: '💰',
    title: 'Competitive Pricing',
    description: 'Best value solutions for every budget, without compromising on quality or service.',
  },
  {
    icon: '🤝',
    title: 'Trusted Solutions',
    description: 'Serving 500+ satisfied customers across Lahore and Pakistan with proven energy solutions.',
  },
]

export default function WhyOurProducts() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Why Customers Choose TalhaTraders"
          subtitle="We combine the right products, expert guidance and reliable after-sales care so you invest with confidence."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="group flex gap-5 bg-[#F7F8FA] hover:bg-white border border-transparent hover:border-[#B47A00]/20 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#B47A00]/10 group-hover:bg-[#B47A00]/20 rounded-2xl flex items-center justify-center text-2xl shrink-0 transition-colors duration-300">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-[#07102D] font-bold text-base mb-2">{reason.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}