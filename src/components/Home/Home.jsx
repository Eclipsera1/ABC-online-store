import React from 'react';
import HeroSection  from './component/HeroSection';
import Rectangle from './component/Rectangle';
import Konsulution from './component/Konsulution';
import Selections from './component/Selections';
import CreditGive from './component/CreditGive';
import Patners from './component/Patners';
import AboutCompany from './component/AboutCompany';


export default function Home() {
  return (
    <div>
        <HeroSection/>
        <Rectangle/>
        <Konsulution/>
        <Selections/>
        <CreditGive/>
        <Patners/>
        <AboutCompany/>
    </div>
  )
}
