'use client'
import React from 'react'

export default function Button({ 
  children, 
  onClick, 
  type = 'button',
  variant = 'primary', 
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  icon = null,
  ...props 
}) {
  const baseClasses = 'font-bold rounded-2xl transition-all duration-500 flex items-center justify-center space-x-2 focus:outline-none relative overflow-hidden group backdrop-blur-sm border border-white/20'
  
  const variants = {
    primary: `
      bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 
      hover:from-emerald-300 hover:via-cyan-400 hover:to-blue-500
      text-white shadow-2xl hover:shadow-emerald-500/25 
      focus:ring-4 focus:ring-emerald-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    secondary: `
      bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-200
      hover:from-slate-50 hover:via-gray-50 hover:to-zinc-100
      text-slate-700 border-slate-300/50 shadow-xl hover:shadow-slate-500/20
      focus:ring-4 focus:ring-slate-500/30
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/40 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
    `,
    danger: `
      bg-gradient-to-br from-red-500 via-pink-500 to-rose-600
      hover:from-red-400 hover:via-pink-400 hover:to-rose-500
      text-white shadow-2xl hover:shadow-red-500/30
      focus:ring-4 focus:ring-red-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    outline: `
      border-2 border-gradient-to-r from-emerald-400 to-cyan-500
      bg-gradient-to-br from-emerald-50/80 to-cyan-50/80
      hover:from-emerald-100/90 hover:to-cyan-100/90
      text-emerald-600 hover:text-emerald-700
      shadow-xl hover:shadow-emerald-500/20
      focus:ring-4 focus:ring-emerald-500/30
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-emerald-500/10 before:via-transparent before:to-cyan-500/10 before:opacity-0 hover:before:opacity-100
    `,
    ghost: `
      bg-gradient-to-br from-transparent to-transparent
      hover:from-emerald-100/50 hover:to-cyan-100/50
      text-emerald-600 hover:text-emerald-700
      shadow-lg hover:shadow-emerald-500/15
      focus:ring-4 focus:ring-emerald-500/20
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-emerald-500/5 before:via-transparent before:to-cyan-500/5 before:opacity-0 hover:before:opacity-100
    `,
    edit: `
      bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700
      hover:from-blue-400 hover:via-indigo-500 hover:to-purple-600
      text-white shadow-2xl hover:shadow-blue-500/30
      focus:ring-4 focus:ring-blue-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    update: `
      bg-gradient-to-br from-amber-400 via-orange-500 to-red-600
      hover:from-amber-300 hover:via-orange-400 hover:to-red-500
      text-white shadow-2xl hover:shadow-amber-500/30
      focus:ring-4 focus:ring-amber-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    success: `
      bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600
      hover:from-green-300 hover:via-emerald-400 hover:to-teal-500
      text-white shadow-2xl hover:shadow-green-500/30
      focus:ring-4 focus:ring-green-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    warning: `
      bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600
      hover:from-yellow-300 hover:via-amber-400 hover:to-orange-500
      text-white shadow-2xl hover:shadow-yellow-500/30
      focus:ring-4 focus:ring-yellow-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `,
    info: `
      bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600
      hover:from-sky-300 hover:via-blue-400 hover:to-indigo-500
      text-white shadow-2xl hover:shadow-sky-500/30
      focus:ring-4 focus:ring-sky-500/50
      transform hover:scale-110 hover:-translate-y-1 active:scale-95
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:via-transparent before:to-transparent before:opacity-0 hover:before:opacity-100
      after:absolute after:inset-0 after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-white/20 after:opacity-0 hover:after:opacity-100
    `
  }
  
  const sizes = {
    xs: 'px-3 py-2 text-xs min-h-[32px] rounded-xl',
    sm: 'px-4 py-2.5 text-sm min-h-[36px] rounded-xl',
    md: 'px-6 py-3 text-base min-h-[44px] rounded-2xl',
    lg: 'px-8 py-4 text-lg min-h-[52px] rounded-2xl',
    xl: 'px-10 py-5 text-xl min-h-[60px] rounded-3xl',
    '2xl': 'px-12 py-6 text-2xl min-h-[68px] rounded-3xl'
  }
  
  const disabledClasses = disabled || loading ? 'opacity-40 cursor-not-allowed !transform-none hover:!scale-100 hover:!translate-y-0 grayscale' : ''
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      {...props}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping animation-delay-0"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-ping animation-delay-300"></div>
        <div className="absolute bottom-1/4 left-3/4 w-1.5 h-1.5 bg-white rounded-full animate-ping animation-delay-700"></div>
      </div>
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
      
      {loading ? (
        <>
          <div className="relative z-20 flex items-center space-x-2">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="font-bold tracking-wide">Memproses...</span>
          </div>
        </>
      ) : (
        <div className="relative z-20 flex items-center space-x-2">
          {icon && <span className="flex items-center">{icon}</span>}
          <span className="font-bold tracking-wide drop-shadow-sm">{children}</span>
        </div>
      )}
    </button>
  )
}