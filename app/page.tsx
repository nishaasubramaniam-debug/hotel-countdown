import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import PromoTicker from "@/components/PromoTicker"
import WineDine from "@/components/WineDine"
import Experiences from "@/components/Experiences"
import Rooms from "@/components/Rooms"
import Offers from "@/components/Offers"
import Reviews from "@/components/Reviews"
import WelcomeLetter from "@/components/WelcomeLetter"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PromoTicker />
        <WineDine />
        <Experiences />
        <Rooms />
        <Offers />
        <Reviews />
        <WelcomeLetter />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}