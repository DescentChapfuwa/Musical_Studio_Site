import Navbar from "./components/layout/Navbar"
import Hero from "./components/home/Hero"
import AudienceSelector from "./components/home/AudienceSelector"
import ServicesPreview from "./components/home/ServicesPreview"



const App = () => {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <AudienceSelector/>
      <ServicesPreview/>
    </main>
  )
}

export default App