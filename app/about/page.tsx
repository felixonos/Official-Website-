"use client";
import { Metadata } from "next";
import React from "react";
import OurJourney from "../components/AboutUs/OurJourney/OurJourney";
import OurMission from "../components/AboutUs/OurMission/OurMission";
import OurVision from "../components/AboutUs/OurVission/OurVision";
import Team from "../components/AboutUs/Team/Team";
import Subscription from "../components/Common/Subscribe/Subscription";

export const metadata: Metadata = {
  title: "Penaid Limited",
  description: "About Penaid Limited",
  keywords:
    "loans, students, student loan,pensioners,Retirement,School fees, pensioners loan, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: `https://devwebsite.penaid.co/about`,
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
    url: "https://devwebsite.penaid.co/about",
    title: "Penaid Limited",
    description: "About Penaid Limited",
    images: [
      {
        url: "",
        width: 1200,
        height: 630,
        alt: "Text Image",
      },
    ],
  },
};
const About = () => {
  return (
    <main>
      <OurJourney />
      <OurMission />
      <OurVision />
      <Team />
      <Subscription />
    </main>
  );
};

export default About;
