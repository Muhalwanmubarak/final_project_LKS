'use client'
import React from 'react'
import Card from './Card'

export default function StatCard({ 
  title, 
  value, 
  icon, 
  color = 'emerald', 
  trend = null,
  subtitle = null,
  className = '' 
}) {
  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-500',
      text: 'text-emerald-600',
      bgLight: 'bg-emerald-50'
    },
    blue: {
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      bgLight: 'bg-blue-50'
    },
    purple: {
      bg: 'bg-purple-500',
      text: 'text-purple-600',
      bgLight: 'bg-purple-50'
    },
    orange: {
      bg: 'bg-orange-500',
      text: 'text-orange-600',
      bgLight: 'bg-orange-50'
    }
  }

  const colors = colorClasses[color] || colorClasses.emerald

  return (
    <Card hover className={`${className}`}>
      <div className="flex items-center">
        <div className={`${colors.bg} p-3 rounded-lg`}>
          <div className="text-white text-xl">
            {icon}
          </div>
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500">{subtitle}</p>
          )}
          {trend && (
            <div className={`flex items-center mt-1 text-sm ${
              trend.type === 'up' ? 'text-green-600' : 
              trend.type === 'down' ? 'text-red-600' : 'text-gray-600'
            }`}>
              {trend.type === 'up' && (
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {trend.type === 'down' && (
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
              <span>{trend.value}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}