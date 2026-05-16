import React from 'react'
import LandingPage from '../components/LandingPage'
import Sidebar from '../sections/Style Guide/Sidebar'
import Colors from '../sections/Style Guide/Colors'
import Fonts from '../sections/Style Guide/Fonts'
import RichText from '../sections/Style Guide/RichText'
import SGButtons from '../sections/Style Guide/SGButtons'

const StyleGuide = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        title="Style Guide"
        description="This style guide page contains styles and components that are to be used throughout a website."
      />

      <div className='flex flex-col lg:flex-row gap-10 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-10'>

        {/* SIDEBAR */}
        <Sidebar />

        {/* CONTENT */}
        <div className='w-full flex flex-col gap-10'>

          <Colors />

          <Fonts />

          <RichText />

          <SGButtons />

        </div>

      </div>

    </div>
  )
}

export default StyleGuide