import React from 'react'
import SubNav from './components/SubNav'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Featured from './components/Featured'
import ChooseUs from './components/ChooseUs'
import Circle from './components/Circle'
import Saying from './components/Saying'
import Questions from './components/Questions'
import Footer from './components/Footer'


const App = () => {
  return (
    <div className="h-screen bg-gray-100">
      <SubNav />
      <Navbar/>
      <HeroSection/>
      <Featured/>
      <ChooseUs/>
      <Circle/>
      <Saying/>
      <Questions />
      <Footer/>
    </div>
  )
}

export default App