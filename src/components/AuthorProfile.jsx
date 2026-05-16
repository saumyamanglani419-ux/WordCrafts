import React from 'react'
import Paragraph from './Paragraph'

const AuthorProfile = ({ value }) => {
  return (
    <div className='flex flex-col justify-center items-center text-center'>
      
      <div className='w-[140px] h-[140px] sm:w-[170px] sm:h-[170px] lg:w-[202px] lg:h-[202px] rounded-full overflow-hidden'>
        <img
          className='w-full h-full object-cover'
          src={value.image}
          alt=""
        />
      </div>

      <h2 className='text-[20px] sm:text-[22px] lg:text-[24px] font-semibold mt-4'>
        {value.name}
      </h2>

      <Paragraph className='text-[14px] sm:text-[15px] lg:text-[16px]'>
        {value.role}
      </Paragraph>

    </div>
  )
}

export default AuthorProfile