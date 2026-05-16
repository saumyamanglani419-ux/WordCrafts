import React from 'react'
import Button from './Button'
import Heading from './Heading'

const HeadingWithButton = ({ children }) => {
  return (
    <div className='flex flex-col sm:flex-row justify-between sm:items-center gap-5 h-auto'>

      <Heading className='mt-6 sm:mt-10 mb-0 sm:mb-10'>
        {children}
      </Heading>

      <Button to='/articles'>
        View All
      </Button>

    </div>
  )
}

export default HeadingWithButton