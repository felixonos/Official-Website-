
import Articles from './components/Home/Articles/Articles'
import Calculator from './components/Common/Calculator/Calculator'
import FAQ from './components/Home/FAQ/FAQ'
import HowItWorks from './components/Home/HowItWorks/HowItWorks'
import PentionerEligibility from './components/Home/PensionerEligibility/PentionerEligibility'
import Pensioners from './components/Home/Pensioners/Pensioners'
import PensionVideo from './components/Home/PensionVideoScreen/PensionVideo'
import StudentEligibility from './components/Common/StudentEligibility/StudentEligibility'
import Students from './components/Home/Students/Students'
import Subscribe from './components/Home/Subscribe/Subscribe'
import Testimonials from './components/Home/Testimonials/Testimonials'
import PenPay from './components/Home/PenPay/Penpay'
import Padi from './components/Home/Padi/Padi'


export default function Home() {
  return (
    <main>
      <PensionVideo/>
    <Calculator/>
      <Padi/>
     <Pensioners/>
      <PentionerEligibility/>
      <PenPay/>
      <Students/>
      <StudentEligibility/>
      <HowItWorks/>
      <Articles/>
      <Testimonials/>
      <FAQ/>
      <Subscribe/>
    </main>

  )
}
