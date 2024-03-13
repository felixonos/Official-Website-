import Articles from "./components/Home/Articles/Articles";
import Calculator from "./components/Common/Calculator/Calculator";
import FAQ from "./components/Home/FAQ/FAQ";
import HowItWorks2 from "./components/Home/HowItWorks/HowItWorks";
import PentionerEligibility from "./components/Home/PensionerEligibility/PentionerEligibility";
import Pensioners from "./components/Home/Pensioners/Pensioners";
import PensionVideo from "./components/Home/PensionVideoScreen/PensionVideo";
import StudentEligibility from "./components/Common/StudentEligibility/StudentEligibility";
import Students from "./components/Home/Students/Students";
import Subscribe2 from "./components/Home/Subscribe/Subscribe";
import Testimonials2 from "./components/Home/Testimonials/Testimonials";
import PenPay from "./components/Home/PenPay/Penpay";
import PadiOld from "./components/Home/Padi/Padi";
import { Metadata } from "next";
import Hero from "./components/Home/v2/Hero";
import Serving from "./components/Home/v2/Serving";
import Padi from "./components/Home/v2/Padi";
import Certifi from "./components/Home/v2/Certifi";
import HowItWorks from "./components/Home/v2/HowItWorks";
import Address from "./components/Home/v2/Address";
import Subscribe from "./components/Home/v2/Subscribe";
import Testimonials from "./components/Home/v2/Testimonials";

export const metadata: Metadata = {
  title: "Penaid Limited",
  description: "Financing for Learners and Pensioners",
  keywords:
    "loans, students, student loan,pensioners,Retirement,School fees, pensioners loan, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL,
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
    url: process.env.NEXT_PUBLIC_SEO_BASE_URL!,
    title: "Penaid Limited",
    description: "Financing for Learners and Pensioners",
    images: [
      {
        url:
          process.env.NEXT_PUBLIC_SEO_BASE_URL! +
          "assets/images/common/MicrosoftTeams-image.png",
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
      <Hero />
      <Serving />
      <Padi />
      <Certifi />
      <HowItWorks />
      <Address />
      <Testimonials />
      <Subscribe />
      {/* <PensionVideo />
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
      <Subscribe /> */}
    </main>
  );
}
