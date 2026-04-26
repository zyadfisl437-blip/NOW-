import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { PopularPlaces } from "@/components/popular-places"
import { PopularCompanies } from "@/components/popular-companies"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PopularPlaces />
      <PopularCompanies />
      <Footer />
    </main>
  )
}
