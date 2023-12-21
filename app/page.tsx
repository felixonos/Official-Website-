import Articles from "./components/Home/Articles/Articles";
import Calculator from "./components/Common/Calculator/Calculator";
import FAQ from "./components/Home/FAQ/FAQ";
import HowItWorks from "./components/Home/HowItWorks/HowItWorks";
import PentionerEligibility from "./components/Home/PensionerEligibility/PentionerEligibility";
import Pensioners from "./components/Home/Pensioners/Pensioners";
import PensionVideo from "./components/Home/PensionVideoScreen/PensionVideo";
import StudentEligibility from "./components/Common/StudentEligibility/StudentEligibility";
import Students from "./components/Home/Students/Students";
import Subscribe from "./components/Home/Subscribe/Subscribe";
import Testimonials from "./components/Home/Testimonials/Testimonials";
import PenPay from "./components/Home/PenPay/Penpay";
import Padi from "./components/Home/Padi/Padi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Penaid Limited",
  description: "Financing for Learners and Pensioners",
  keywords:
    "loans, students, student loan,pensioners,Retirement,School fees, pensioners loan, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: `https://devwebsite.penaid.co/`,
    languages: {
      "en-US": `en-US`,
    },
  },
  verification: {
    google: "google-verification add your ID here",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      // noimageindex: true,
      // 'max-video-preview': -1,
      // 'max-image-preview': 'large',
      // 'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://devwebsite.penaid.co/",
    title: "Penaid Limited",
    description: "Financing for Learners and Pensioners",
    images: [
      {
        // url: "https://devwebsite.penaid.co/assets/images/common/padiStudent.png",
        url: "https://devwebsite.penaid.co/assets/images/common/padiStudent.png",
        width: 1200,
        height: 630,
        alt: "Text Image",
      },
    ],
  },
};

export default function Home() {
  return (
    <main>
      <PensionVideo />
      <Calculator />
      <Padi />
      <Pensioners />
      <PentionerEligibility />
      <PenPay />
      <Students />
      <StudentEligibility />
      <HowItWorks />
      <Articles />
      <Testimonials />
      <FAQ />
      <Subscribe />
    </main>
  );
}
