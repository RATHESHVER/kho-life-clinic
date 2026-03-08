import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Services from "../components/Services"
import Nutrition from "../components/Nutrition"
import Products from "../components/Products"
import Gallery from "../components/Gallery"
import Appointment from "../components/Appointment"
import Footer from "../components/Footer"
import Contact from "../components/Contact"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Nutrition />
      <Products />
      <Gallery />
      <Appointment />
      <Contact />
      <Footer />
    </>
  )
}