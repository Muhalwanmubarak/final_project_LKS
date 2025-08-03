'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navigation from '../../components/Navigation'
import dataManager from '../../utils/dataManager'

export default function DashboardPage() {
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [dashboardData, setDashboardData] = useState(null)

  useEffect(() => {
    try {
      // Check authentication
      const authStatus = localStorage.getItem('isAuthenticated')
      const userData = localStorage.getItem('user')
      
      if (authStatus === 'true' && userData) {
        setIsAuthenticated(true)
        try {
          setUser(JSON.parse(userData))
        } catch (parseError) {
          console.error('Error parsing user data:', parseError)
          // Clear invalid data and redirect
          localStorage.removeItem('user')
          localStorage.removeItem('isAuthenticated')
          router.push('/auth/signin')
          return
        }
        setIsVisible(true)
        
        // Load dashboard data
        loadDashboardData()
        
        // Listen for data changes to update dashboard stats
        const handleDataChange = () => {
          loadDashboardData()
        }

        window.addEventListener('farmingDataChanged', handleDataChange)
        
        return () => {
          window.removeEventListener('farmingDataChanged', handleDataChange)
        }
      } else {
        // Redirect to sign in if not authenticated
        router.push('/auth/signin')
      }
    } catch (error) {
      console.error('Error in dashboard useEffect:', error)
      router.push('/auth/signin')
    }
  }, [router])

  const loadDashboardData = () => {
    try {
      const reportData = dataManager.calculateReportData()
      const recentHarvests = dataManager.getHarvests().slice(-4)
      const recentRevenues = dataManager.getRevenues().slice(-2)
      
      setDashboardData({
        ...reportData,
        recentHarvests,
        recentRevenues
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    router.push('/')
  }

  // Show loading or redirect if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    )
  }

  // Generate stats from real data
  const getStats = () => {
    if (!dashboardData) {
      return [
        { title: 'Total Tanaman', value: '0', change: '0%', icon: '🌱', color: 'green' },
        { title: 'Panen Bulan Ini', value: '0 Kg', change: '0%', icon: '🌾', color: 'yellow' },
        { title: 'Pendapatan', value: 'Rp 0', change: '0%', icon: '💰', color: 'blue' },
        { title: 'Efisiensi', value: '0%', change: '0%', icon: '📈', color: 'purple' }
      ]
    }

    const formatCurrency = (amount) => {
      if (amount >= 1000000) {
        return `Rp ${(amount / 1000000).toFixed(1)}M`
      } else if (amount >= 1000) {
        return `Rp ${(amount / 1000).toFixed(0)}K`
      }
      return `Rp ${amount.toLocaleString()}`
    }

    // Calculate current month harvest
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const currentMonthHarvest = dashboardData.recentHarvests
      .filter(harvest => {
        const harvestDate = new Date(harvest.harvestDate)
        return harvestDate.getMonth() === currentMonth && harvestDate.getFullYear() === currentYear
      })
      .reduce((sum, harvest) => sum + harvest.amount, 0)

    return [
      { 
        title: 'Total Tanaman', 
        value: dashboardData.totalPlants.toLocaleString(), 
        change: '+12%', 
        icon: '🌱',
        color: 'green'
      },
      { 
        title: 'Panen Bulan Ini', 
        value: `${currentMonthHarvest.toLocaleString()} Kg`, 
        change: '+8%', 
        icon: '🌾',
        color: 'yellow'
      },
      { 
        title: 'Pendapatan', 
        value: formatCurrency(dashboardData.totalRevenue), 
        change: '+15%', 
        icon: '💰',
        color: 'blue'
      },
      { 
        title: 'Efisiensi', 
        value: `${dashboardData.efficiency}%`, 
        change: '+3%', 
        icon: '📈',
        color: 'purple'
      }
    ]
  }

  const stats = getStats()

  // Generate recent activities from real data
  const getRecentActivities = () => {
    if (!dashboardData) return []

    const activities = []

    // Add recent harvests
    dashboardData.recentHarvests.forEach(harvest => {
      const timeAgo = getTimeAgo(harvest.harvestDate)
      activities.push({
        type: 'harvest',
        message: `Panen ${harvest.plantName} sebanyak ${harvest.amount.toLocaleString()} Kg`,
        time: timeAgo,
        icon: '🌾',
        date: new Date(harvest.harvestDate)
      })
    })

    // Add recent revenues
    dashboardData.recentRevenues.forEach(revenue => {
      const timeAgo = getTimeAgo(revenue.date)
      activities.push({
        type: 'income',
        message: `${revenue.source} ${dataManager.formatCurrency(revenue.amount)}`,
        time: timeAgo,
        icon: '💰',
        date: new Date(revenue.date)
      })
    })

    // Sort by date (newest first) and take top 4
    return activities
      .sort((a, b) => b.date - a.date)
      .slice(0, 4)
  }

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Baru saja'
    if (diffInHours < 24) return `${diffInHours} jam lalu`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return '1 hari lalu'
    if (diffInDays < 7) return `${diffInDays} hari lalu`
    
    return date.toLocaleDateString('id-ID')
  }

  const recentActivities = getRecentActivities()

  const quickActions = [
    { title: 'Catat Panen', href: '/panen', icon: '🌾', color: 'bg-yellow-500' },
    { title: 'Tambah Tanaman', href: '/tanaman', icon: '🌱', color: 'bg-green-500' },
    { title: 'Input Pendapatan', href: '/pendapatan', icon: '💰', color: 'bg-blue-500' },
    { title: 'Lihat Laporan', href: '/laporan', icon: '📊', color: 'bg-purple-500' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-green-50 relative overflow-hidden">
      {/* Enhanced Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Elegant Floating Orbs */}
        <div className="absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-teal-200/25 to-cyan-200/25 rounded-full filter blur-3xl animate-blob-reverse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-r from-green-300/30 to-emerald-300/30 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
        
        {/* Refined Floating Elements */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl opacity-15 animate-float text-emerald-600/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 8}s`
            }}
          >
            {['🌱', '🌾', '💰', '📊'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
        
        {/* Enhanced Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      {/* Navigation */}
      <Navigation currentPage="dashboard" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Selamat datang kembali! Berikut ringkasan aktivitas pertanian Anda.</p>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="group bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-500 relative overflow-hidden">
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <span className="text-3xl">{stat.icon}</span>
                  </div>
                  <span className={`text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Quick Actions */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 mb-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                radial-gradient(circle at 20% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)
              `
            }}></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">⚡</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Aksi Cepat</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  href={action.href}
                  className="group flex items-center space-x-4 p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-gray-50/50"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                    <span className="text-xl">{action.icon}</span>
                  </div>
                  <span className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-300">{action.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities & Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Enhanced Recent Activities */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">📋</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Aktivitas Terbaru</h2>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="group flex items-start space-x-4 p-5 rounded-2xl bg-gradient-to-r from-gray-50 to-emerald-50/30 hover:from-emerald-50 hover:to-green-50 transition-all duration-300 border border-gray-100 hover:border-emerald-200 hover:shadow-md">
                  <div className="text-2xl">{activity.icon}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced Weather & Tips */}
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/20 relative overflow-hidden">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">🌤️</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Cuaca & Tips</h2>
            </div>
            
            {/* Enhanced Weather Info */}
            <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 rounded-2xl p-6 mb-8 border border-blue-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xl font-bold text-gray-900">Makassar</span>
                  <p className="text-sm text-gray-600">Hari ini</p>
                </div>
                <div className="text-5xl animate-bounce">☀️</div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">28°C</span>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-700">Cerah</p>
                  <p className="text-xs text-gray-600">Kelembaban 65%</p>
                </div>
              </div>
            </div>

            {/* Enhanced Tips */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                <span className="text-emerald-500">💡</span>
                <span>Tips Hari Ini</span>
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                  <span className="text-emerald-500 mt-1 text-lg">🌱</span>
                  <p className="text-sm font-medium text-gray-700">Cuaca cerah cocok untuk penyiraman pagi hari</p>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-green-50 border border-green-100">
                  <span className="text-green-500 mt-1 text-lg">🌾</span>
                  <p className="text-sm font-medium text-gray-700">Periksa kondisi tanaman jagung di lahan B</p>
                </div>
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-teal-50 border border-teal-100">
                  <span className="text-teal-500 mt-1 text-lg">💧</span>
                  <p className="text-sm text-gray-600">Waktu yang tepat untuk pemupukan padi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}