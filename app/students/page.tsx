import React from "react";
import LoanCalculator from "../components/Common/Calculator/Calculator";
import FundDreams from "../components/Student/FundDream/FundDreams";
import PartnerSection from "../components/Student/Partners/Partners";
import WhyChooseUs from "../components/Common/WhyChooseUs/WhyChooseUs";
import HowItWorkSection from "../components/Common/HowItWorks/HowItWorkSection";
import Subscription from "../components/Common/Subscribe/Subscription";
import StudentEligibility from "../components/Common/StudentEligibility/StudentEligibility";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifi",
  description: "Student Loans",
  keywords:
    "loans, students, student loan,School fees, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL! + `students`,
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
    url: process.env.NEXT_PUBLIC_SEO_BASE_URL! + "students",
    title: "Penaid Limited",
    description: "Penaid for students | making education accessible for all",
    images: [
      {
        url:
          process.env.NEXT_PUBLIC_SEO_BASE_URL! +
          "assets/images/common/Certifi.png",
        width: 1200,
        height: 630,
        alt: "Text Image",
      },
    ],
  },
};

const Students = () => {
  const stepsData = [
    {
      id: "STEP 1",
      title: "Browse Universities and Courses",
      description: "Choose a university course and configure the loan amount",
      imgSrc: "/assets/images/students/studentStep1.svg",
    },
    {
      id: "STEP 2",
      title: "Fill Student and Sponsor Details",
      description: "Fill out details for the sponsor as well as the student.",
      imgSrc: "/assets/images/students/studentStep2.svg",
    },
    {
      id: "STEP 3",
      title: "Submit Documents",
      description:
        "Submit sponsor and student documents then await verification.",
      imgSrc: "/assets/images/students/studentStep3.svg",
    },
    {
      id: "STEP 4",
      title: "Loan Approved & Disbursed",
      description:
        "Verify your mode of repayments, upload proof of deposit, and the loan gets disbursed.",
      imgSrc: "/assets/images/students/studentStep4.svg",
    },
  ];
  const cardDetails = [
    {
      image: "/assets/images/students/studentStep1.svg",
      title: "Student loans tailored to your needs",
      text: "We have the right loans to accommodate your tuition fees against your monthly income. Our loan calculator shows you your eligibility to apply and the duration of your repayment.",
    },
    {
      image: "/assets/images/students/studentStep2.svg",
      title: "No Collateral",
      text: "Applying for a loan at a bank mostly requires that you provide collateral but with us, it's not the case. All we need is your bank statement and a few documents.",
    },
    {
      image: "/assets/images/students/studentStep3.svg",
      title: "Low Interest Rates",
      text: "Our monthly interest rates go as low as 2.5% with no extra charges. Interest rates like these are hard to come by these days.",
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
      <FundDreams />
      <PartnerSection />
      {/* <LoanCalculator /> */}
      {/* <HowItWorkSection
        steps={stepsData}
        imagePath="/assets/images/students/StudentLadypix.svg"
      /> */}
      <WhyChooseUs cardData={cardDetails} />
      <StudentEligibility />
      <Subscription />
    </main>
  );
};

export default Students;
