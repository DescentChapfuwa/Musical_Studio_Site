import Navbar from "./components/layout/Navbar"
import Hero from "./components/home/Hero"
import AudienceSelector from "./components/home/AudienceSelector"



const App = () => {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <AudienceSelector/>
    </main>
  )
}

export default App