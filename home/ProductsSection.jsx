import SectionTitle from '../ui/SectionTitle'
import ProductCard from './ProductCard'

const products = [
  { name: 'Solar Panels', description: 'High-efficiency monocrystalline and polycrystalline panels for homes and businesses.', image: '/images/prods/solar-panels.jpg', tag: 'Best Seller' },
  { name: 'Inverter Panels', description: 'Pure sine wave inverters and hybrid inverter systems for reliable power backup.', image: '/images/prods/inverter-panels.jpg', tag: null },
  { name: 'Lithium Batteries', description: 'Long-life lithium iron phosphate batteries with high cycle count and fast charging.', image: '/images/prods/lithium-batteries.jpg', tag: 'Popular' },
  { name: 'Tubular Batteries', description: 'Deep cycle tubular batteries ideal for UPS and solar energy storage systems.', image: '/images/prods/tubular-batteries.jpg', tag: null },
  { name: 'TOMZN Breakers', description: 'Premium TOMZN circuit breakers for safe and reliable electrical protection.', image: '/images/prods/tomzn-breakers.jpg', tag: null },
  { name: 'DVR Systems', description: 'Advanced digital video recorders supporting multi-channel HD surveillance footage.', image: '/images/prods/dvr-systems.jpg', tag: null },
  { name: 'Security Cameras', description: 'IP and analog cameras with night vision and weatherproof housing for 24/7 monitoring.', image: '/images/prods/security-cameras.jpg', tag: null },
  { name: 'Batteries', description: 'Wide range of automotive, dry, and maintenance-free batteries for every need.', image: '/images/prods/batteries.jpg', tag: null },
]

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Products"
          title="Everything You Need for Energy & Security"
          subtitle="Reliable products for your energy and security needs — available across all major brands."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}