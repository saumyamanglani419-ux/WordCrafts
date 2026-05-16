import React from 'react'
import LandingPage from "../components/LandingPage"
import LicenseContent from '../sections/LicenseContent'

const Licenses = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="Licenses"
        description="All graphical assets in this template are licensed for personal and commercial use. If you'd like to use a specific asset, please check the license below."
      />

      <LicenseContent />

    </div>
  )
}

export default Licenses