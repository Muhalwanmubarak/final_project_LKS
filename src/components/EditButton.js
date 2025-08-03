'use client'
import React from 'react'

export default function EditButton({ 
  onClick, 
  children = 'Edit',
  variant = 'edit',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  icon = null,
  ...props 
}) {
  const baseClasses = 'font-bold rounded-2xl transition-all duration-500 flex items-center justify-center space-x-2 focus:outline-none relative overflow-hidden group backdrop-blur-sm border border-white/20'
  
  const variants = {
    edit: `
      bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700
      hover:from-blue-400 hover:via-indigo-500 hover:to-purple-600
      text-white shadow-2xl hover:shadow-blue-500/30
      focus:ring-4 focus:ring-blue-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
    `,
    update: `
      bg-gradient-to-br from-amber-400 via-orange-500 to-red-600
      hover:from-amber-300 hover:via-orange-400 hover:to-red-500
      text-white shadow-2xl hover:shadow-amber-500/30
      focus:ring-4 focus:ring-amber-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
    `,
    save: `
      bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600
      hover:from-green-300 hover:via-emerald-400 hover:to-teal-500
      text-white shadow-2xl hover:shadow-green-500/30
      focus:ring-4 focus:ring-green-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
    `,
    delete: `
      bg-gradient-to-br from-red-500 via-pink-500 to-rose-600
      hover:from-red-400 hover:via-pink-400 hover:to-rose-500
      text-white shadow-2xl hover:shadow-red-500/30
      focus:ring-4 focus:ring-red-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
    `,
    view: `
      bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600
      hover:from-sky-300 hover:via-blue-400 hover:to-indigo-500
      text-white shadow-2xl hover:shadow-sky-500/30
      focus:ring-4 focus:ring-sky-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
    `
  }
  
  const sizes = {
    xs: 'px-3 py-2 text-xs min-h-[32px] rounded-xl',
    sm: 'px-4 py-2.5 text-sm min-h-[36px] rounded-xl',
    md: 'px-5 py-2.5 text-sm min-h-[40px] rounded-2xl',
    lg: 'px-6 py-3 text-base min-h-[44px] rounded-2xl',
    xl: 'px-8 py-4 text-lg min-h-[52px] rounded-3xl'
  }
  
  const disabledClasses = disabled || loading ? 'opacity-40 cursor-not-allowed !transform-none hover:!scale-100 hover:!translate-y-0 grayscale' : ''
  
  const getDefaultIcon = () => {
    const iconSize = size === 'xs' || size === 'sm' ? 'w-4 h-4' : size === 'xl' ? 'w-6 h-6' : 'w-5 h-5'
    
    switch (variant) {
      case 'edit':
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        )
      case 'update':
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        )
      case 'save':
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        )
      case 'delete':
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        )
      case 'view':
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        )
      default:
        return (
          <svg className={iconSize} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        )
    }
  }
  
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      {...props}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
        <div className="absolute top-3/4 right-1/4 w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
        <div className="absolute bottom-1/4 left-3/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '600ms'}}></div>
      </div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
      
      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {loading ? (
        <div className="relative z-20 flex items-center space-x-2">
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="font-bold tracking-wide">Loading...</span>
        </div>
      ) : (
        <div className="relative z-20 flex items-center space-x-2">
          <span className="flex items-center drop-shadow-sm">{icon || getDefaultIcon()}</span>
          <span className="font-bold tracking-wide drop-shadow-sm">{children}</span>
        </div>
      )}
    </button>
  )
}