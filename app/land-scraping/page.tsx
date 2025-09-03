import React from "react";
import FundDreams from "../components/Student/FundDream/FundDreams";
import PartnerSection from "../components/Student/Partners/Partners";
import WhyChooseUs from "../components/Common/WhyChooseUs/WhyChooseUs";
import HowItWorkSection from "../components/Common/HowItWorks/HowItWorkSection";
import Subscription from "../components/Common/Subscribe/Subscription";
import StudentEligibility from "../components/Common/StudentEligibility/StudentEligibility";
import { Metadata } from "next";
import CommunityVideo from "../components/Student/CommunityVideo/CommunityVideo";
import Subscribe from "../components/Home/v2/Subscribe";

// export const metadata: Metadata = {
//   title: "Certifi",
//   description: "Student Loans",
//   keywords:
//     "loans, students, student loan,School fees, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, fintech, sdg, tuition finance, specialty finance,",
//   alternates: {
//     canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL! + `students`,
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
//     url: process.env.NEXT_PUBLIC_SEO_BASE_URL! + "students",
//     title: "Penaid Limited",
//     description: "Penaid for students | making education accessible for all",
//     images: [
//       {
//         url:
//           process.env.NEXT_PUBLIC_SEO_BASE_URL! +
//           "assets/images/common/Certifi.png",
//         width: 1200,
//         height: 630,
//         alt: "Text Image",
//       },
//     ],
//   },
// };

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
      image: "/assets/images/students/certIco1.png",
      title: "No Collateral Needed",
      text: "Secure your tuition loan with Penaid without the need for any collateral.",
    },
    {
      image: "/assets/images/students/certIco2.png",
      title: "Dedicated Support Team",
      text: "Our dedicated support team is here to address all your queries and concerns, ensuring a seamless experience.",
    },
    {
      image: "/assets/images/students/certIco3.png",
      title: "Stress-Free Process",
      text: "Experience a hassle-free journey with Penaid, where every step is smooth and devoid of unnecessary stress.",
    },
    {
      image: "/assets/images/students/certIco4.png",
      title: "Quick Application Process",
      text: "Sign up for your tuition loan and receive credit approval in a timely manner, ensuring you get the support you need without delay.",
    },
    {
      image: "/assets/images/students/certIco5.png",
      title: "Enhanced Credit Profile",
      text: "Penaid helps you build and strengthen your creditworthiness, opening doors to more financial opportunities in the future. ",
    },
  ];
  return (
    <main>
      <FundDreams />
      <PartnerSection />
      {/* <CommunityVideo /> */}
      <WhyChooseUs cardData={cardDetails} />
      <StudentEligibility />
      <Subscribe />
    </main>
  );
};

export default Students;
