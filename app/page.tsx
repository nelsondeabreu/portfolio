import About from "@/components/sections/about";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Services from "@/components/sections/services";
import TechSkills from "@/components/sections/tech-skills";


export default function Home() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <Services />
      <Process />
      <TechSkills />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}