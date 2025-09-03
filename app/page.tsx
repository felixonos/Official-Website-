import { Metadata } from "next";
import Hero from "./components/Home/v2/Hero";
import Serving from "./components/Home/v2/Serving";
import Padi from "./components/Home/v2/Padi";
import Certifi from "./components/Home/v2/Certifi";
import HowItWorks from "./components/Home/v2/HowItWorks";
import Address from "./components/Home/v2/Address";
import Subscribe from "./components/Home/v2/Subscribe";
import Testimonials from "./components/Home/v2/Testimonials";
import SliderTestimonials from "./components/Home/v2/Testimonials/SliderTestimonials";
import { TESTIMONIALS } from "./components/Home/v2/Testimonials/data";

// export const metadata: Metadata = {
//   title: "Penaid Limited",
//   description: "Financing for Learners and Pensioners",
//   keywords:
//     "loans, students, student loan,pensioners,Retirement,School fees, pensioners loan, school fees, Best loan rates, Low interest loans, How to get a student loan,Student loan repayment options, Impact, consumer finance, edutech, pensions, retirees, fintech, sdg, tuition finance, specialty finance,",
//   alternates: {
//     canonical: process.env.NEXT_PUBLIC_SEO_BASE_URL,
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
//     },
//   },
//   openGraph: {
//     type: "website",
//     url: process.env.NEXT_PUBLIC_SEO_BASE_URL!,
//     title: "Penaid Limited",
//     description: "Financing for Learners and Pensioners",
//     images: [
//       {
//         url:
//           process.env.NEXT_PUBLIC_SEO_BASE_URL! +
//           "assets/images/common/MicrosoftTeams-image.png",
//         width: 1200,
//         height: 630,
//         alt: "Text Image",
//       },
//     ],
//   },
// };

export default function Home() {
  return (
    <main>
      <Hero />
      <Serving />
      <Padi />
      <Certifi />
      <HowItWorks />
      <Address />
      {/* <Testimonials /> */}
      <SliderTestimonials testimonials={TESTIMONIALS} />
      <Subscribe />
    </main>
  );
}
