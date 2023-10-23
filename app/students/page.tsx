import React from 'react'
import LoanCalculator from '../components/Common/Calculator/Calculator'
import FundDreams from '../components/Student/FundDream/FundDreams'
import PartnerSection from '../components/Student/Partners/Partners'
import WhyChooseUs from '../components/Common/WhyChooseUs/WhyChooseUs'
import HowItWorkSection from '../components/Common/HowItWorks/HowItWorkSection'
import Subscription from '../components/Common/Subscribe/Subscription'
import StudentEligibility from '../components/Common/StudentEligibility/StudentEligibility'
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