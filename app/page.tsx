import React from 'react'
import GameCard from './components/GameCard'
import CategoryNav from './components/CategoryNav'
import Footer from './components/Footer'
import CategoryExplorer from './components/CategoryExplorer'

const page = () => {
  return (
    <div className=' bg-blue-200 h-screen'>
     <CategoryExplorer/>
        <CategoryNav />
          <div >
          <GameCard/> 
          </div>
       <Footer/>
    </div>
  )
}

export default page