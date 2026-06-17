import ProductsHero from '@/components/products/ProductsHero'
import ProductCategories from '@/components/products/ProductCategories'
import FeaturedProducts from '@/components/products/FeaturedProducts'
import WhyOurProducts from '@/components/products/WhyOurProducts'
import ProductInquiryCTA from '@/components/products/ProductInquiryCTA'
import ProductsFAQ from '@/components/products/ProductsFAQ'
import FinalCTA from '@/components/products/FinalCTA'

export const metadata = {
  title: 'Products | TalhaTraders',
  description:
    'Explore solar panels, inverters, lithium batteries, tubular batteries, TOMZN breakers, DVR systems and security cameras available at TalhaTraders.',
  keywords: [
    'Solar Panels',
    'Solar Products',
    'Inverters',
    'Lithium Batteries',
    'Tubular Batteries',
    'Batteries',
    'TOMZN Breakers',
    'DVR Systems',
    'Security Cameras',
    'Solar Equipment Pakistan',
  ],
  openGraph: {
    title: 'Products | TalhaTraders',
    description:
      'Explore solar panels, inverters, lithium batteries, TOMZN breakers, DVR systems and security cameras at TalhaTraders.',
    url: 'https://talhatraders.com/products',
    siteName: 'TalhaTraders',
  },
}

export default function ProductsPage() {
  return (
    <main>
      <ProductsHero />
      <ProductCategories />
      <FeaturedProducts />
      <WhyOurProducts />
      <ProductInquiryCTA />
      <ProductsFAQ />
      <FinalCTA />
    </main>
  )
}