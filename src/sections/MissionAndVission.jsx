import React from 'react'
import Heading from '../components/Heading'
import Paragraph from '../components/Paragraph'

const MissionAndVission = () => {
  return (
    <div className='w-full min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-16 sm:py-20'>

      <Heading>
        Our mission & vision
      </Heading>

      {/* CONTENT */}
      <div className='w-full flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-10 py-10'>

        <Paragraph className='w-full lg:w-[48%] text-[14px] sm:text-[16px] leading-8'>
          We’re passionate about pushing the boundaries of creativity and
          technology. Our platform is a go-to resource for web designers,
          developers, and digital marketers looking to enhance their skills
          and stay updated on the latest trends.
        </Paragraph>

        <Paragraph className='w-full lg:w-[48%] text-[14px] sm:text-[16px] leading-8'>
          Our blog is designed to inspire and educate, offering deep dives
          into design practical solutions for real-world challenges. We aim
          to empower you with the insights and tools needed to transform
          your ideas into impactful digital experiences.
        </Paragraph>

      </div>

      {/* IMAGE */}
      <img
        className='rounded-4xl w-full object-cover'
        src="ArticlesImg.jpg"
        alt=""
      />

    </div>
  )
}

export default MissionAndVission