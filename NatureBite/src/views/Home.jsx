import React from 'react'
import Navbar from './../component/Navbar'
import Footer from './../component/Footer'   

function Home() {
  return (
    <div className="min-h-screen bg-green-100">
      
      <Navbar />

      <h1 className="text-3xl font-bold text-center mt-10">
        Welcome to NatureBite
      </h1>

      <Footer />

    </div>
  )
}

export default Home;