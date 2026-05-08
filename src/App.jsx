import Navbar from "./components/layout/Navbar"
import Hero from "./components/home/Hero"
import AudienceSelector from "./components/home/AudienceSelector"
import ServicesPreview from "./components/home/ServicesPreview"
import Process from "./components/home/Process"




const App = () => {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <AudienceSelector/>
      <ServicesPreview/>
      <Process/>
    </main>
  )
}

export default App