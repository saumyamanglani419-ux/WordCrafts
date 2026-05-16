import React from 'react'

const Paragraph = ({
  children,
  className = ""
}) => {
  return (
    <p
      className={`text-[14px] sm:text-[15px] lg:text-[16px] leading-7 text-gray-600 ${className}`}
    >
      {children}
    </p>
  )
}

export default Paragraph