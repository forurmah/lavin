import { FeaturedProducts } from '../components/home/FeaturedProducts'
import { HomeHero } from '../components/home/HomeHero'
import { ConsultSection, HowItWorks, Statement, StoreSection } from '../components/home/HomeSections'
import { MoodChapters } from '../components/home/MoodChapters'
import { shop } from '../lib/shop'

export default function Home() {
  return (
    <>
      <title>{`${shop.name} | ${shop.tagline}`}</title>
      <HomeHero />
      <Statement />
      <FeaturedProducts />
      <MoodChapters />
      <StoreSection />
      <ConsultSection />
      <HowItWorks />
    </>
  )
}
