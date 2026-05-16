import React from 'react'

const Heading = ({ children, className = "" }) => {
  return (
    <h1
      className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight ${className}`}
    >
      {children}
    </h1>
  )
}

export default Heading