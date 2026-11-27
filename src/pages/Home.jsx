import Header from "../components/Header/Header.jsx"
import Hero from "../components/Hero/Hero.jsx"
import About from "../components/About/About.jsx"
import Menu from "../components/Menu/Menu.jsx"
import PromoBanner from "../components/PromoBanner/PromoBanner.jsx"
import Testimonials from "../components/Testimonials/Testimonials.jsx"
import Contact from "../components/Contact/Contact.jsx"
import Footer from "../components/Footer/Footer.jsx"
import NextLabBadge from "../components/NextLabBadge/NextLabBadge.jsx"


export default function Home() {
    return (
        <>
            {/* 🔹 Ancla para el botón "volver arriba" */}
            <div id="top-page" />
            <Header />
            <Hero />
            <About />
            <Menu />
            <PromoBanner />
            <Testimonials />
            <Contact />
            <Footer />
            <NextLabBadge />
        </>
    )
}