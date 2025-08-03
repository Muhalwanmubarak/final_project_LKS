'use client'
import React from 'react'

export default function Card({ 
  children, 
  className = '', 
  hover = false, 
  padding = 'p-6',
  background = 'bg-white',
  shadow = 'shadow-lg',
  rounded = 'rounded-xl',
  border = 'border border-gray-100'
}) {
  const hoverClass = hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''
  
  return (
    <div className={`${background} ${shadow} ${rounded} ${border} ${padding} ${hoverClass} ${className}`}>
      {children}
    </div>
  )
}