'use client'
import React from 'react'

export default function SubmitButton({ 
  children,
  isEditing = false,
  isSubmitting = false,
  disabled = false,
  className = '',
  editText = 'Update',
  saveText = 'Simpan',
  loadingText = 'Menyimpan...',
  size = 'md',
  ...props 
}) {
  const baseClasses = 'font-bold rounded-2xl transition-all duration-500 flex items-center justify-center space-x-2 focus:outline-none relative overflow-hidden group backdrop-blur-sm border border-white/20 text-white'
  
  const gradientClasses = isEditing 
    ? `bg-gradient-to-br from-amber-400 via-orange-500 to-red-600
       hover:from-amber-300 hover:via-orange-400 hover:to-red-500
       shadow-2xl hover:shadow-amber-500/30
       focus:ring-4 focus:ring-amber-500/50
       transform hover:scale-110 hover:-translate-y-1 active:scale-95`
    : `bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600
       hover:from-green-300 hover:via-emerald-400 hover:to-teal-500
       shadow-2xl hover:shadow-green-500/30
       focus:ring-4 focus:ring-green-500/50
       transform hover:scale-110 hover:-translate-y-1 active:scale-95`
  
  const sizes = {
    sm: 'px-6 py-2.5 text-sm min-h-[40px]',
    md: 'px-8 py-3 text-base min-h-[44px]',
    lg: 'px-10 py-4 text-lg min-h-[52px]',
    xl: 'px-12 py-5 text-xl min-h-[60px]'
  }
  
  const disabledClasses = disabled || isSubmitting ? 'opacity-40 cursor-not-allowed !transform-none hover:!scale-100 hover:!translate-y-0 grayscale' : ''
  
  const getIcon = () => {
    const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' || size === 'xl' ? 'h-6 w-6' : 'h-5 w-5'
    
    if (isSubmitting) {
      return (
        <svg className={`animate-spin ${iconSize}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )
    }
    
    if (isEditing) {
      return (
        <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    }
    
    return (
      <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
      </svg>
    )
  }
  
  const getText = () => {
    if (isSubmitting) return loadingText
    if (isEditing) return editText
    return saveText
  }
  
  return (
    <button
      type="submit"
      disabled={disabled || isSubmitting}
      className={`${baseClasses} ${gradientClasses} ${sizes[size]} ${disabledClasses} ${className}`}
      {...props}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '400ms'}}></div>
        <div className="absolute bottom-1/4 left-3/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{animationDelay: '800ms'}}></div>
      </div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
      
      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Pulse effect for loading */}
      {isSubmitting && (
        <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse"></div>
      )}
      
      <div className="relative z-20 flex items-center justify-center space-x-2">
        <span className="flex items-center drop-shadow-sm">{getIcon()}</span>
        <span className="font-bold tracking-wide drop-shadow-sm">{children || getText()}</span>
      </div>
    </button>
  )
}