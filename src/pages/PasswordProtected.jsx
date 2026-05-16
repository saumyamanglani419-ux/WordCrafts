import React from 'react'
import LandingPage from '../components/LandingPage'
import Heading from '../components/Heading'

const PasswordProtected = () => {
  return (
    <div className='overflow-hidden'>

      <LandingPage
        className='whitespace-nowrap'
        title="Password protection"
        description="Protect your page from unauthorised persons using password authentication."
      />

      <div className='mt-12 sm:mt-16 lg:mt-20 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-6 sm:gap-8'>

        <Heading>
          Enter Password
        </Heading>

        <input
          className='border border-gray-300 w-full lg:w-[600px] xl:w-[700px] px-5 rounded-xl py-3 outline-none focus:border-black transition-all duration-300'
          placeholder='Enter your password'
        />

        <button className="bg-black text-white flex justify-center items-center w-full lg:w-[600px] xl:w-[700px] py-3.5 text-sm font-medium rounded-xl gap-2 hover:opacity-90 transition-all duration-300">
          Submit Now
        </button>

      </div>

    </div>
  )
}

export default PasswordProtected