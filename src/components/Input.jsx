import React from 'react'
import { ArrowRight } from 'lucide-react'

const Input = () => {
  return (
    <div className='w-full max-w-[430px] min-h-[60px] px-2 sm:px-[4px] py-2 bg-white rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-2'>

      <input
        className='w-full flex-1 focus:outline-none text-black text-[14px] sm:text-[15px] px-2'
        type="email"
        placeholder='Email address'
      />

      <button className="w-full sm:w-fit bg-[#12000a] text-white py-3 px-4 rounded-xl flex justify-center items-center gap-2 text-[13px] sm:text-sm font-semibold hover:opacity-90 transition-all duration-300">
        
        Submit Now

        <ArrowRight
          size={15}
          className='sm:w-[15px] sm:h-[15px]'
        />

      </button>

    </div>
  )
}

export default Input