import React from 'react'
import LandingPage from '../components/LandingPage'
import ChangelogSection from '../sections/ChangelogSection'

const Changelog = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="Changelog"
        description="This page was last updated on 17 May 2026"
      />

      <ChangelogSection />

    </div>
  )
}

export default Changelog