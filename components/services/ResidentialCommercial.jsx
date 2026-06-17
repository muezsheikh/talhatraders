import Image from 'next/image'
import SectionTitle from "@/ui/SectionTitle"

const WHATSAPP_URL = `https://wa.me/923001234567?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20`

const solutions = [
  {
    type: 'Residential',
    emoji: '🏠',
    heading: 'Residential Solutions',
    description:
      'Energy-efficient solar and backup solutions for homes and residential communities. We size the system precisely for your daily usage so you get the best return on your investment.',
    points: [
      'Home solar panel systems',
      'Backup battery setup',
      'Single-phase inverter install',
      'Security camera setup',
    ],
    image: '/images/prods/solar-panels.jpg',
    accent: 'from-[#B47A00]/20 to-[#D89A00]/10',
    border: 'border-[#B47A00]/30',
    cta: 'residential%20solar%20project.',
  },
  {
    type: 'Commercial',
    emoji: '🏢',
    heading: 'Commercial Solutions',
    description:
      'Scalable energy systems for offices, shops, warehouses and industrial facilities. We handle large loads, three-phase systems and multi-site installations with full project management.',
    points: [
      'Commercial solar arrays',
      'Three-phase inverter systems',
      'Industrial battery banks',
      'Multi-camera surveillance',
    ],
    image: '/images/prods/inverter-panels.jpg',
    accent: 'from-[#07102D]/60 to-[#0D1F4A]/40',
    border: 'border-white/20',
    cta: 'commercial%20energy%20project.',
    dark: true,
  },
]

export default function ResidentialCommercial() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Solutions"
          title="Solutions For Every Need"
          subtitle="Whether it's a home or a factory — we have the right system, team and experience to deliver."
          center
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutions.map((sol) => (
            <div
              key={sol.type}
              className={`group relative rounded-3xl overflow-hidden border ${sol.border} shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <Image
                  src={sol.image}
                  alt={sol.heading}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${sol.accent}`} />
                {/* Extra dark overlay for readability */}
                <div className="absolute inset-0 bg-[#07102D]/50" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 md:p-10 min-h-[380px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl">{sol.emoji}</span>
                    <span className="bg-[#B47A00]/30 border border-[#B47A00]/50 text-[#D89A00] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      {sol.type}
                    </span>
                  </div>

                  <h2 className="text-white font-bold text-2xl md:text-3xl mb-4 leading-tight">
                    {sol.heading}
                  </h2>
                  <p className="text-white/70 text-base leading-relaxed mb-7">
                    {sol.description}
                  </p>

                  <ul className="grid grid-cols-2 gap-2 mb-8">
                    {sol.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-white/80 text-sm">
                        <span className="w-4 h-4 rounded-full bg-[#B47A00]/30 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-2.5 h-2.5 text-[#D89A00]">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`${WHATSAPP_URL}${sol.cta}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#B47A00] hover:bg-[#D89A00] text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all duration-300 w-fit shadow-xl"
                >
                  <WAIcon />
                  Discuss {sol.type} Project
                </a>
              </div>
            </div>
          ))}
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