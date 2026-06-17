// import ServicesHero from '@/components/services/ServicesHero'
// import ServicesOverview from '@/components/services/ServicesOverview'
// import ServicesGrid from '@/components/services/ServicesGrid'
// import HowWeWork from '@/components/services/HowWeWork'
// import ResidentialCommercial from '@/components/services/ResidentialCommercial'
// import WhyTrustUs from '@/components/services/WhyTrustUs'
// import ServicesFAQ from '@/components/services/ServicesFAQ'
// import ServicesFinalCTA from '@/components/services/ServicesFinalCTA'
import ServicesHero from "@/components/services/ServicesHero"
import ServicesOverview from "@/components/services/ServicesOverview"
import ServicesGrid from "@/components/services/ServicesGrid"
import HowWeWork from "@/components/services/HowWeWork"
import ResidentialCommercial from "@/components/services/ResidentialCommercial"
import WhyTrustUs from "@/components/services/WhyTrustUs"
import ServicesFAQ from "@/components/services/ServicesFAQ"

import ServicesFinalCTA from "@/components/services/ServicesFinalCTA"
export const metadata = {
  title: 'Services | TalhaTraders',
  description:
    'Professional solar installation services, inverter setup, battery installation, maintenance support and energy consultation by TalhaTraders.',
  keywords: [
    'Solar Installation',
    'Solar Services',
    'Inverter Installation',
    'Battery Installation',
    'Solar Maintenance',
    'Solar Solutions Pakistan',
    'TalhaTraders Services',
    'Energy Solutions',
  ],
  openGraph: {
    title: 'Services | TalhaTraders',
    description:
      'Professional solar installation, inverter setup, battery installation and maintenance services by TalhaTraders in Lahore, Pakistan.',
    url: 'https://talhatraders.com/services',
    siteName: 'TalhaTraders',
  },
}

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesOverview />
      <ServicesGrid />
      <HowWeWork />
      <ResidentialCommercial />
      <WhyTrustUs />
      <ServicesFAQ />
      <ServicesFinalCTA />
    </main>
  )
}