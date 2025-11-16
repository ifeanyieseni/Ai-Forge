import Header from '@/components/Header'
import BackgroundEffects from '@/components/BackgroundEffects'
import Hero from '@/components/Hero'
import WhyUs from '@/components/WhyUs'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="relative h-full w-full dark:bg-[#190526] overflow-hidden">
      <BackgroundEffects />
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
