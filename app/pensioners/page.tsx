import React from 'react'
import LoanCalculator from '../components/Student/Calculator/Calculator'
import PentionerEligibility from '../components/Home/PensionerEligibility/PentionerEligibility'
import FundDreams from '../components/Student/FundDream/FundDreams'
import PartnerSection from '../components/Student/Partners/Partners'
import WhyChooseUs from '../components/Student/WhyChooseUs/WhyChooseUs'
import HowItWorkSection from '../components/Student/HowItWorks/HowItWorkSection'
import Subscription from '../components/Student/Subscribe/Subscription'
import Testimonials from '../components/Home/Testimonials/Testimonials'
import ExperienceRetirement from '../components/Pensioners/ExperienceRetirement/ExperienceRetirement'
import PensionerHero from '../components/Pensioners/PensionerHero/PensionerHero'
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
      <Subscription/>     
    </main>
  )
}


export default Pensioners