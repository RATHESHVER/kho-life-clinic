import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Stats from "../components/Stats"
import About from "../components/About"
import Services from "../components/Services"
import Products from "../components/Products"
import Gallery from "../components/Gallery"
import Testimonials from "../components/Testimonials"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import WhatsappButton from "../components/WhatsappButton"
import Updates from "../components/Updates"
import Conditions from "../components/Conditions"
import ClinicVideo from "../components/ClinicVideo"
import Instagram from "../components/Instagram"

export default function Home() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <Stats/>
      <About/>
      <Services/>
      <Products/>
      <Conditions/>
      <Gallery/>
      <Updates/>
      <Testimonials/>
      <Instagram/>
      <Contact/>
      <Footer/>
      <WhatsappButton/>
    </>
  )
}