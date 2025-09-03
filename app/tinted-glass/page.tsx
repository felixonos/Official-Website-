import React from "react";
import WhyChooseUs from "../components/Common/WhyChooseUs/WhyChooseUs";
import HowItWorkSection from "../components/Common/HowItWorks/HowItWorkSection";
import PensionerHowItWorks from "../components/Common/PensionerHowItWorks/PensionerHowItWorks";
import PensionerSubscription from "../components/Pensioners/PensionerSubscribe/PensionerSubscription";
import PensionerCalculator from "../components/Pensioners/PensionerCalculator/PensionerCalculator";
import Testimonialsold from "../components/Home/Testimonials/Testimonials";
import ExperienceRetirement from "../components/Pensioners/ExperienceRetirement/ExperienceRetirement";
import PensionerHero from "../components/Pensioners/PensionerHero/PensionerHero";
import MyPensionerEligibility from "../components/Pensioners/MyPensionerEligibility/MyPensionerEligibility";
import PensionerWhyChooseUs from "../components/Pensioners/PensionerWhyChooseUs/PensionerWhyChooseUs";
import PensionLoanRequirement from "../components/Pensioners/PensionLoanRequirement/PensionLoanRequirement";
import { Metadata } from "next";
import Testimonials from "../components/Home/v2/Testimonials";
import Subscribe from "../components/Home/v2/Subscribe";

// export const metadata: Metadata = {
//   title: "Padi",
//   description: "Pensioners Loans",
//   keywords:
//     "loans,pensioners,Retirement, pensioners loan, Best loan rates, Low interest loans, loan repayment options, Impact, consumer finance, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
//   alternates: {
//     canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL! + `pensioners`,
//     languages: {
//       "en-US": `en-US`,
//     },
//   },
//   verification: {
//     google: "google-verification add your ID here",
//   },
//   robots: {
//     index: true,
//     follow: true,
//     nocache: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       // noimageindex: true,
//       // 'max-video-preview': -1,
//       // 'max-image-preview': 'large',
//       // 'max-snippet': -1,
//     },
//   },
//   openGraph: {
//     type: "website",
//     url: process.env.NEXT_PUBLIC_SEO_BASE_URL! + "pensioners",
//     title: "Penaid Limited",
//     description:
//       "Penaid for pensioners | financial solution easily accessible for pensioners",
//     images: [
//       {
//         url:
//           process.env.NEXT_PUBLIC_SEO_BASE_URL! +
//           "assets/images/common/Padi.png",
//         width: 1200,
//         height: 630,
//         alt: "Text Image",
//       },
//     ],
//   },
// };

const Pensioners = () => {
  const stepsData = [
    {
      id: "STEP 1",
      title: "Fill in your pension and loan details",
      description:
        "Tell us your monthly pension and choose the loan structure.",
      imgSrc: "/assets/images/students/studentStep1.svg",
    },
    {
      id: "STEP 2",
      title: "Fill in your details and documentation",
      description: "Fill out all your details and upload your documents.",
      imgSrc: "/assets/images/students/studentStep2.svg",
    },
    {
      id: "STEP 3",
      title: "Register modes of payment",
      description:
        "After your loan gets approved in principle, verify your mode of repayment.",
      imgSrc: "/assets/images/students/studentStep3.svg",
    },
    {
      id: "STEP 4",
      title: "Loan Approved & Disbursed",
      description:
        "Your loan gets approved and disbursed after verification of your repayment method.",
      imgSrc: "/assets/images/students/studentStep4.svg",
    },
  ];

  const cardDetails = [
    {
      image: "/assets/images/students/studentStep1.svg",
      title: "Loans as per your pension",
      text: "At Penaid, we have the right loan to suit your monthly pension. Our loan calculator shows you your eligibility to apply and the duration of your repayment.",
    },
    {
      image: "/assets/images/students/studentStep2.svg",
      title: "No Collateral",
      text: "Applying for a loan at a bank mostly requires that you provide collateral but with us, it's not the case. All we need is your bank statement and a few documents.",
    },
    {
      image: "/assets/images/students/studentStep3.svg",
      title: "Low Interest Rates",
      text: "Penaid monthly interest rates go as low as 4% with no extra charges. Interest rates like these are hard to come by these days.",
    },
    {
      image: "/assets/images/students/studentStep4.svg",
      title: "Customer Support",
      text: "Our team of customer service experts are readily available 24/7 to answer your questions and to guide you when and where necessary.",
    },
    {
      image: "/assets/images/students/studentStep5.svg",
      title: "We truly care about you",
      text: "It's more than the loan, it's about being there for you when you need us the most through our value-added services we aim to enrich lives.",
    },
  ];

  return (
    <main>
      <PensionerHero />
      <ExperienceRetirement />
      <PensionerWhyChooseUs cardData={cardDetails} />
      <MyPensionerEligibility />
      <Testimonials />
      <Subscribe />
    </main>
  );
};

export default Pensioners;
