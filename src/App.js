import React from 'react'
import Navbar from './moduls/Navbar/Navbar'
import Header from './components/Header/Header'
import Features from './components/Features/Features'
import Services from './components/Services/Services'
import Portofolio from './components/Portofolio/Portofolio'
import ReviewBox from './components/ReviewBox/ReviewBox'
import Footer from './moduls/Footer/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Features />
      <Services />
      <Portofolio />
      <ReviewBox />
      <Footer />
    </>
  )
}

export default App