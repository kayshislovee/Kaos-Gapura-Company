import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsappFloat.jsx'
import { useReveal } from './hooks/useReveal.js'
import Process from './components/Process.jsx'

export default function App() {
  useReveal()

  return (
    <>
      <div className="site-backdrop" aria-hidden="true" />
      <div className="page">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Products />
            <Process />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  )
}