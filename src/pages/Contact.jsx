import React from 'react'
import LandingPage from '../components/LandingPage'
import GetInTouch from '../sections/GetInTouch'

const Contact = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="Contact"
        description="We'd love to hear from you! Whether you have a question, feedback, or would like to discuss a collaboration, feel free to reach out."
      />

      <GetInTouch />

    </div>
  )
}

export default Contact