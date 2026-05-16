import React from 'react'
import HeadingWithButton from '../components/HeadingWithButton'
import { authorsData } from '../data/AuthorProfile'
import AuthorProfile from '../components/AuthorProfile'

const MeetOurAuthors = () => {
  return (
    <div className='w-full min-h-screen px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 pt-16 sm:pt-20'>

      <HeadingWithButton>
        Meet our authors
      </HeadingWithButton>

      <div className='flex flex-wrap justify-center lg:justify-between gap-10 sm:gap-16 py-10'>

        {authorsData.map((value) => (
          <AuthorProfile
            value={value}
            key={value.id}
          />
        ))}

      </div>

    </div>
  )
}

export default MeetOurAuthors