import React from 'react'
import LoanCalculator from '../components/Student/Calculator/Calculator'
import Eligibility from '../components/Student/Eligibility/Eligibility'
import FundDreams from '../components/Student/FundDream/FundDreams'
import PartnerSection from '../components/Student/Partners/Partners'
import WhyChooseUs from '../components/Student/WhyChooseUs/WhyChooseUs'
import HowItWorkSection from '../components/Student/HowItWorks/HowItWorkSection'
import Subscription from '../components/Student/Subscribe/Subscription'
import StudentEligibility from '../components/Home/StudentEligibility/StudentEligibility'
const Students = () => {
  return (
   <main>
      <FundDreams/>
      <PartnerSection/>
      <LoanCalculator/>
      <HowItWorkSection/>
      <WhyChooseUs/>
      <StudentEligibility/>
      <Subscription/>  
    </main>
  )
}

export default Students