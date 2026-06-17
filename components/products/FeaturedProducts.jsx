// import SectionTitle from '../ui/SectionTitle'
// import ProductCard from '../home/ProductCard'
import SectionTitle from "@/ui/SectionTitle"
import ProductCard from "@/home/ProductCard"

const featured = [
  {
    name: 'Solar Panels',
    description: 'High-efficiency monocrystalline and polycrystalline panels for homes and businesses.',
    image: '/images/prods/solar-panels.jpg',
    tag: 'Best Seller',
  },
  {
    name: 'Lithium Batteries',
    description: 'Long-life lithium iron phosphate batteries with high cycle count and fast charging.',
    image: '/images/prods/lithium-batteries.jpg',
    tag: 'Popular',
  },
  {
    name: 'Inverter Panels',
    description: 'Pure sine wave inverters and hybrid inverter systems for reliable power backup.',
    image: '/images/prods/inverter-panels.jpg',
    tag: null,
  },
  {
    name: 'Security Cameras',
    description: 'IP and analog cameras with night vision and weatherproof housing for 24/7 monitoring.',
    image: '/images/prods/security-cameras.jpg',
    tag: null,
  },
  {
    name: 'TOMZN Breakers',
    description: 'Premium TOMZN circuit breakers for safe and reliable electrical protection.',
    image: '/images/prods/tomzn-breakers.jpg',
    tag: null,
  },
  {
    name: 'DVR Systems',
    description: 'Advanced digital video recorders supporting multi-channel HD surveillance footage.',
    image: '/images/prods/dvr-systems.jpg',
    tag: null,
  },
  {
    name: 'Tubular Batteries',
    description: 'Deep cycle tubular batteries ideal for UPS and solar energy storage systems.',
    image: '/images/prods/tubular-batteries.jpg',
    tag: null,
  },
  {
    name: 'Batteries',
    description: 'Wide range of automotive, dry, and maintenance-free batteries for every need.',
    image: '/images/prods/batteries.jpg',
    tag: null,
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Featured Products"
          title="Featured Products"
          subtitle="Explore some of our most requested energy and security solutions."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}