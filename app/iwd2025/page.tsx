"use client";
import { Metadata } from "next";
import Hero from "../components/iwd2025/Hero";
import Message from "../components/iwd2025/Message";
import MessageDanfo from "../components/iwd2025/MessageDanfo";
import MessageFooter from "../components/iwd2025/MessageFooter";
import StaffMessage from "../components/iwd2025/StaffMessage";

export const metadata: Metadata = {
  title: "Happy International Women's Day",
  description: "Happy International Women's Day",
  keywords:
    "Penaid, loans,pensioners,Retirement, pensioners loan, Best loan rates, Low interest loans, loan repayment options, Impact, consumer finance, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL! + `iwd2025`,
    languages: {
      "en-US": `en-US`,
    },
  },

  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: process.env.NEXT_PUBLIC_SEO_BASE_URL! + "iwd2025",
    title: "Penaid Limited - Happy International Women's Day",
    description:
      "Penaid for pensioners | financial solution easily accessible for pensioners",
    images: [
      {
        url:
          process.env.NEXT_PUBLIC_SEO_BASE_URL! +
          "assets/images/iwd2025/danfo/1.png",
        width: 1200,
        height: 630,
        alt: "Text Image",
      },
    ],
  },
};

function Page() {
  return (
    <div>
      <Hero />
      <Message />
      <StaffMessage />
      <MessageDanfo />
      <MessageFooter />
    </div>
  );
}

export default Page;