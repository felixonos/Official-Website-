import React from 'react'

import LoanCalculator from '../components/Common/Calculator/Calculator'
import WhyChooseUs from '../components/Common/WhyChooseUs/WhyChooseUs'
import HowItWorkSection from '../components/Common/HowItWorks/HowItWorkSection'
import Subscription from '../components/Common/Subscribe/Subscription'
import Testimonials from '../components/Home/Testimonials/Testimonials'
import ExperienceRetirement from '../components/Pensioners/ExperienceRetirement/ExperienceRetirement'
import PensionerHero from '../components/Pensioners/PensionerHero/PensionerHero'
import PentionerEligibility from '../components/Home/PensionerEligibility/PentionerEligibility'
import PensionLoanRequirement from '../components/Pensioners/PensionLoanRequirement/PensionLoanRequirement'

const Pensioners = () => {
  return (
  <main>
      <PensionerHero/>
      <ExperienceRetirement 
        videoSrc="https://www.youtube.com/watch?v=E0Nxr9U9SFM&pp=ygUKdHZjIHBlbmFpZA%3D%3D" 
      />
      <PensionLoanRequirement/>
       <LoanCalculator/>
      <HowItWorkSection/>
      <WhyChooseUs/>
      <PentionerEligibility />
      <Testimonials/>
      <Subscription/>     
    </main>
  )
}


export default Pensioners