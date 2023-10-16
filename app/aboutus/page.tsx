import React from 'react'
import OurJourney from '../components/AboutUs/OurJourney/OurJourney'
import OurMission from '../components/AboutUs/OurMission/OurMission'
import OurVision from '../components/AboutUs/OurVission/OurVision'
import Team from '../components/AboutUs/Team/Team'

function AboutUs() {
  return (
    <main>
        <OurJourney />
        <OurMission/>
        <OurVision/>
        <Team/>
    </main>
  )
}

export default AboutUs