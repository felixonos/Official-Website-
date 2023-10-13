import Image from 'next/image'
import Articles from './components/Home/Articles/Articles'
import Calculator from './components/Home/Calculator/Calculator'
import FAQ from './components/Home/FAQ/FAQ'
import HowItWorks from './components/Home/HowItWorks/HowItWorks'
import PentionerEligibility from './components/Home/PensionerEligibility/PentionerEligibility'
import Pensioners from './components/Home/Pensioners/Pensioners'
import PensionVideo from './components/Home/PensionVideoScreen/PensionVideo'
import StudentEligibility from './components/Home/StudentEligibility/StudentEligibility'
import Students from './components/Home/Students/Students'
import Subscribe from './components/Home/Subscribe/Subscribe'
import Testimonials from './components/Home/Testimonials/Testimonials'


export default function Home() {
  return (
    <main>
      <PensionVideo></PensionVideo>
      <Calculator></Calculator>
      <Pensioners></Pensioners>
      <PentionerEligibility></PentionerEligibility>
      <Students></Students>
      <StudentEligibility></StudentEligibility>
      <HowItWorks></HowItWorks>
      <Articles></Articles>
      <Testimonials></Testimonials>
      <FAQ></FAQ>
      <Subscribe></Subscribe>
    </main>

  )
}
