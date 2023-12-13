"use client";
import { Metadata } from "next";
import React from "react";
import OurJourney from "../components/AboutUs/OurJourney/OurJourney";
import OurMission from "../components/AboutUs/OurMission/OurMission";
import OurVision from "../components/AboutUs/OurVission/OurVision";
import Team from "../components/AboutUs/Team/Team";
import Subscription from "../components/Common/Subscribe/Subscription";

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
