"use client";
import { Metadata } from "next";
import React from "react";
import OurJourney from "../components/AboutUs/OurJourney/OurJourney";
import OurMission from "../components/AboutUs/OurMission/OurMission";
import OurVision from "../components/AboutUs/OurVission/OurVision";
import Team from "../components/AboutUs/Team/Team";
import Subscription from "../components/Common/Subscribe/Subscription";
import Subscribe from "../components/Home/v2/Subscribe";

// export const metadata: Metadata = {
//   title: "About Us",
//   description: "About Us",
// };

const About = () => {
  return (
    <main>
      <OurJourney />
      <OurMission />
      <OurVision />
      <Team />
      <Subscribe />
      {/* <Subscription /> */}
    </main>
  );
};

export default About;
