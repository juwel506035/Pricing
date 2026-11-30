import AwesomeSection from './Componets/AwesomeSection/AwesomeSection.jsx'
import HeroSection from './Componets/HeroSection/HeroSection.jsx'
import NavBar from './Componets/DaisyNav/NavBar/NavBar.jsx'
import PhoneChart from './Componets/PhoneChart/PhoneChart.jsx'
import PriceOptions from './Componets/PriceOptions/PriceOptions.jsx'
import './App.css'

function App() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <AwesomeSection />
      <PriceOptions />
      <PhoneChart />
    </>
  )
}

export default App
