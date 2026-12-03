import React, { useContext } from 'react'
import Hero from '../component/Hero'
import LatestCollections from '../component/LatestCollections'
import BestSeller from '../component/BestSeller'
import OurPolicy from '../component/OurPolicy'
import LetterBox from '../component/LetterBox'
import FooterInfo from '../component/FooterInfo'
import Footer from '../component/Footer'
import { ShopContext } from '../context/ShopContext'
import { LoaderCircle } from 'lucide-react'

function Home() {
  const { loading } = useContext(ShopContext);
  if(loading){
    return (
      <div className= "mt-15 flex justify-center items-center">
        <div className="p-36">
          <LoaderCircle className = 'h-10 w-10 animate-spin text-[#c587a4]'/>
          </div>
        
      </div>
    );
  }
  return (
    <div>
        <Hero />
        <LatestCollections />
        <BestSeller />
        <OurPolicy />
        <LetterBox />
    </div>
  )
}

export default Home