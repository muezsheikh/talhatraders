// import Hero from '@/components/home/Hero'
// import ProductsSection from '@/components/home/ProductsSection'
// import Categories from '@/components/home/Categories'
// import ServicesSection from '@/components/home/ServicesSection'
// import WhyChooseUs from '@/components/home/WhyChooseUs'
// import BrandTrust from '@/components/home/BrandTrust'
// import FAQ from '@/components/home/FAQ'
// import ContactCTA from '@/components/home/ContactCTA'
import Hero from "@/home/Hero"
import ProductsSection from "@/home/ProductsSection"
import Categories from "@/home/Categories"
import ServicesSection from "@/home/ServicesSection"
import WhyChooseUs from "@/home/WhyChooseUs"
import BrandTrust from "@/home/BrandTrust"
import FAQ from "@/home/FAQ"
import ContactCTA from "@/home/ContactCTA"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProductsSection />
      <Categories />
      <ServicesSection />
      <WhyChooseUs />
      <BrandTrust />
      <FAQ />
      <ContactCTA />
    </main>
  )
}