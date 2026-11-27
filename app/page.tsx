import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Services from "@/components/sections/services";


export default function Home() {
  return (
    <main>
      <Hero />
      <Portfolio />
      <Services />
      <Process />
      <Contact />
    </main>
  )
}