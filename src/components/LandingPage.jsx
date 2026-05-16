import React from 'react'
import FeaturedCard from './FeaturedCard'

const LandingPage = ({
  className = "",
  title,
  description,
  card
}) => {
  return (
    <div className="w-full min-h-screen bg-gray-100 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-16 lg:py-0 flex flex-col lg:flex-row justify-between items-center gap-12">

      {/* LEFT DIV */}
      <div className="w-full lg:w-[55%] min-h-full flex justify-center items-start flex-col text-center lg:text-left">

        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl w-full lg:max-w-[650px] tracking-tight font-bold leading-tight ${className}`}
        >
          {title}
        </h1>

        <p className="text-[15px] sm:text-base lg:text-lg font-medium mt-6 max-w-[700px]">
          {description}
        </p>

      </div>

      {/* RIGHT DIV */}
      <div className="w-full lg:w-auto flex justify-center">
        {card}
      </div>

    </div>
  )
}

export default LandingPage