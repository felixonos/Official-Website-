import React from 'react'
<<<<<<< HEAD
import LoanCalculator from '../components/Common/Calculator/Calculator'
=======
import LoanCalculator from '../components/Student/Calculator/Calculator'
import PentionerEligibility from '../components/Home/PensionerEligibility/PentionerEligibility'
>>>>>>> 1fcad7588a10913b8fe0ce9aad920631b7bddf25
import FundDreams from '../components/Student/FundDream/FundDreams'
import PartnerSection from '../components/Student/Partners/Partners'
import WhyChooseUs from '../components/Common/WhyChooseUs/WhyChooseUs'
import HowItWorkSection from '../components/Common/HowItWorks/HowItWorkSection'
import Subscription from '../components/Common/Subscribe/Subscription'
import Testimonials from '../components/Home/Testimonials/Testimonials'
import ExperienceRetirement from '../components/Pensioners/ExperienceRetirement/ExperienceRetirement'
<<<<<<< HEAD
import PentionerEligibility from '../components/Home/PensionerEligibility/PentionerEligibility'
=======
import PensionerHero from '../components/Pensioners/PensionerHero/PensionerHero'
>>>>>>> 1fcad7588a10913b8fe0ce9aad920631b7bddf25
const Pensioners = () => {
  return (
  <main>
      <PensionerHero/>
      <ExperienceRetirement 
        videoSrc="https://www.youtube.com/watch?v=E0Nxr9U9SFM&pp=ygUKdHZjIHBlbmFpZA%3D%3D" 
      />
       <LoanCalculator/>
      <HowItWorkSection/>
      <WhyChooseUs/>
      <PentionerEligibility />
<<<<<<< HEAD
      <Testimonials/>
      <Subscription/>  
=======
      <Subscription/>     
>>>>>>> 1fcad7588a10913b8fe0ce9aad920631b7bddf25
    </main>
  )
}


export default Pensioners