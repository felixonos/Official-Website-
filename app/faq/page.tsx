import React from "react";
import FaqBlock from "../components/Faq/Faq";
import Subscription from "../components/Common/Subscribe/Subscription";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Penaid Limited",
  description: "FAQ",
  keywords:
    "loans, students, student loan,pensioners,Retirement,School fees, pensioners loan, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: `https://devwebsite.penaid.co/faq`,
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
};

const Faq = () => {
  return (
    <main>
      <section>
        <FaqBlock showTabs={true} showHeader={true} showFooter={true} />
      </section>
      <div className="d-block d-md-none">
        <Subscription />
      </div>
    </main>
  );
};

export default Faq;
