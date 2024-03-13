import "normalize.css";
import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Head from "next/head";
import Header2 from "./components/Header/v2";

export const metadata: Metadata = {
  title: {
    default: "Penaid Limited",
    template: "%s - Penaid Limited",
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <div className="header">
          <Header2 />
        </div>
        <div className="main-content">{children}</div>
        <div className="footer">
          <Footer />
        </div>
      </body>
    </html>
  );
}
