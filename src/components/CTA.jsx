import React from 'react'
import Heading from './Heading'
import Input from './Input'
import FeaturedCard from './FeaturedCard'

const CTA = () => {
  return (
    <div className='w-full min-h-screen py-12 sm:py-16 lg:py-30 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40'>

      <div className='bg-black w-full h-full flex flex-col lg:flex-row rounded-4xl overflow-hidden px-5 sm:px-10 lg:px-20 py-10 lg:py-0'>

        {/* LEFT CONTENT */}
        <div className='w-full lg:w-1/2 h-full py-10 lg:py-20 flex flex-col justify-center items-start gap-6'>

          <Heading className='text-white mb-0 text-center lg:text-left'>
            Join the community — Get Updates and Tips
          </Heading>

          <p className="text-sm sm:text-base text-white font-normal mb-4 text-center lg:text-left">
            Regular updates ensure that readers have access to fresh perspectives, making Poster a must-read.
          </p>

          <Input />

        </div>

        {/* RIGHT CONTENT */}
        <div className='w-full lg:w-1/2 h-full flex justify-center items-center py-10 lg:p-25'>

          <FeaturedCard
            image="cardImg6.jpg"
            category="Social Issues"
            title="The impact of color psychology in web design"
            date="November 11, 2024"
            time="7 mins"
          />

        </div>

      </div>

    </div>
  )
}

export default CTA