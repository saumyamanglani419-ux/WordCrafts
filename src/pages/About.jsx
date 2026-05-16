import React from 'react'
import LandingPage from '../components/LandingPage'
import ImagesSection from "../sections/ImagesSection";
import MissionAndVission from '../sections/MissionAndVission';
import MeetOurAuthors from '../sections/MeetOurAuthors';

const About = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="About Blogie"
        description="At Blogie, we believe that knowledge fuels creativity. Our blog is designed to inspire and educate, offering deep dives into design techniques."
      />

      <ImagesSection />

      <MissionAndVission />

      <MeetOurAuthors />

    </div>
  )
}

export default About