'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import LoadingSpinner from '../../components/LoadingSpinner'
import dataManager from '../../utils/dataManager'

export default function LaporanPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')
  const [reportData, setReportData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsVisible(true)
    loadReportData()

    // Listen for data changes
    const handleDataChange = () => {
      loadReportData()
    }

    window.addEventListener('farmingDataChanged', handleDataChange)
    
    return () => {
      window.removeEventListener('farmingDataChanged', handleDataChange)
    }
  }, [])

  const loadReportData = () => {
    setIsLoading(true)
    try {
      const data = dataManager.calculateReportData()
      setReportData(data)
    } catch (error) {
      console.error('Error loading report data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading || !reportData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="xl" text="Memuat data laporan..." />
      </div>
    )
  }

  const summaryData = {
    totalPlants: reportData.totalPlants,
    totalHarvest: reportData.totalHarvest,
    totalRevenue: reportData.totalRevenue,
    totalExpense: reportData.totalExpense,
    netProfit: reportData.netProfit,
    efficiency: reportData.efficiency
  }

  const monthlyData = reportData.monthlyData
  const cropPerformance = reportData.cropPerformance

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Custom CSS for advanced animations */}
      <style jsx>{`
        @keyframes chartPulse {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        
        @keyframes chartGlow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(34, 197, 94, 0.3)); }
          50% { filter: drop-shadow(0 0 15px rgba(34, 197, 94, 0.6)); }
        }
        
        @keyframes donutRotate {
          from { transform: rotate(-90deg); }
          to { transform: rotate(270deg); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .chart-animate {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .chart-scale {
          animation: scaleIn 0.6s ease-out forwards;
        }
        
        .chart-glow {
          animation: chartGlow 3s ease-in-out infinite;
        }
        
        .donut-animate {
          animation: donutRotate 2s ease-out forwards;
        }
        
        .hover-scale:hover {
          transform: scale(1.05);
          transition: transform 0.3s ease;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-effect {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Report Particles */}
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl opacity-10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${7 + Math.random() * 10}s`
            }}
          >
            📊
          </div>
        ))}
        
        {/* Data Visualization Pattern */}
        <div className="absolute inset-0 bg-data-pattern opacity-5"></div>
        
        {/* Gradient Waves */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-100/20 via-transparent to-pink-100/20 animate-pulse"></div>
      </div>

      {/* Navigation */}
      <Navigation currentPage="laporan" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Laporan</h1>
            <p className="text-gray-600">Analisis komprehensif kinerja usaha pertanian</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="monthly">Bulanan</option>
              <option value="quarterly">Kuartalan</option>
              <option value="yearly">Tahunan</option>
            </select>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Export PDF
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🌱</span>
              </div>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{summaryData.totalPlants.toLocaleString()}</h3>
            <p className="text-sm text-gray-600">Total Tanaman</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🌾</span>
              </div>
              <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full">
                +8%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{summaryData.totalHarvest.toLocaleString()} Kg</h3>
            <p className="text-sm text-gray-600">Total Panen</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                +15%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              Rp {(summaryData.totalRevenue / 1000000).toFixed(1)}M
            </h3>
            <p className="text-sm text-gray-600">Total Pendapatan</p>
          </div>
        </div>

        {/* Advanced Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Advanced Revenue Trend Chart */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 relative overflow-hidden chart-animate hover-scale glass-effect">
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
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Trend Pendapatan Bulanan</h2>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-600 rounded-full"></div>
                  <span className="text-xs text-gray-500">Revenue</span>
                </div>
              </div>
              
              {/* Interactive Line Chart */}
              <div className="relative h-64 mb-6">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  {/* Grid Lines */}
                  <defs>
                    <linearGradient id="revenueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(34, 197, 94, 0.3)" />
                      <stop offset="100%" stopColor="rgba(34, 197, 94, 0.05)" />
                    </linearGradient>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#22c55e" />
                      <stop offset="100%" stopColor="#16a34a" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid */}
                  {[0, 1, 2, 3, 4].map(i => (
                    <line key={i} x1="50" y1={40 + i * 30} x2="350" y2={40 + i * 30} stroke="#f3f4f6" strokeWidth="1" />
                  ))}
                  {monthlyData.map((_, i) => (
                    <line key={i} x1={50 + i * 50} y1="40" x2={50 + i * 50} y2="160" stroke="#f3f4f6" strokeWidth="1" />
                  ))}
                  
                  {/* Area Chart */}
                  <path
                    d={`M 50 ${160 - (monthlyData[0].revenue / 5000000) * 120} ${monthlyData.map((data, i) => 
                      `L ${50 + i * 50} ${160 - (data.revenue / 5000000) * 120}`
                    ).join(' ')} L 350 160 L 50 160 Z`}
                    fill="url(#revenueGradient)"
                    className="animate-pulse"
                  />
                  
                  {/* Line Chart */}
                  <path
                    d={`M 50 ${160 - (monthlyData[0].revenue / 5000000) * 120} ${monthlyData.map((data, i) => 
                      `L ${50 + i * 50} ${160 - (data.revenue / 5000000) * 120}`
                    ).join(' ')}`}
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    fill="none"
                    className="chart-glow"
                  />
                  
                  {/* Data Points */}
                  {monthlyData.map((data, i) => (
                    <g key={i}>
                      <circle
                        cx={50 + i * 50}
                        cy={160 - (data.revenue / 5000000) * 120}
                        r="6"
                        fill="white"
                        stroke="#22c55e"
                        strokeWidth="3"
                        className="hover:r-8 transition-all duration-300 cursor-pointer drop-shadow-md"
                      />
                      <circle
                        cx={50 + i * 50}
                        cy={160 - (data.revenue / 5000000) * 120}
                        r="3"
                        fill="#22c55e"
                        className="animate-pulse"
                      />
                    </g>
                  ))}
                  
                  {/* Labels */}
                  {monthlyData.map((data, i) => (
                    <text key={i} x={50 + i * 50} y="180" textAnchor="middle" className="text-xs fill-gray-500">
                      {data.month}
                    </text>
                  ))}
                </svg>
              </div>
              
              {/* Revenue Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg border border-emerald-100 hover-scale cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="text-lg font-bold text-emerald-600">
                    Rp {(Math.max(...monthlyData.map(d => d.revenue)) / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-gray-600">Tertinggi</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-100 hover-scale cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="text-lg font-bold text-blue-600">
                    Rp {(monthlyData.reduce((sum, d) => sum + d.revenue, 0) / monthlyData.length / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-xs text-gray-600">Rata-rata</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100 hover-scale cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="text-lg font-bold text-purple-600">+18.2%</div>
                  <div className="text-xs text-gray-600">Growth</div>
                </div>
              </div>
            </div>
          </div>

          {/* Advanced Profit Analysis with Donut Chart */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 relative overflow-hidden chart-animate hover-scale glass-effect">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)
                `
              }}></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Analisis Keuntungan</h2>
              
              {/* Advanced Donut Chart */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full donut-animate" viewBox="0 0 200 200">
                    <defs>
                      <linearGradient id="profitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22c55e" />
                        <stop offset="100%" stopColor="#16a34a" />
                      </linearGradient>
                      <linearGradient id="expenseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge> 
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Background Circle */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#f3f4f6" strokeWidth="20" />
                    
                    {/* Profit Arc */}
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="url(#profitGradient)"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeDasharray={`${(summaryData.netProfit / summaryData.totalRevenue) * 502.65} 502.65`}
                      className="drop-shadow-lg"
                      filter="url(#glow)"
                    />
                    
                    {/* Expense Arc */}
                    <circle
                      cx="100"
                      cy="100"
                      r="60"
                      fill="none"
                      stroke="url(#expenseGradient)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${(summaryData.totalExpense / summaryData.totalRevenue) * 377} 377`}
                      className="drop-shadow-md"
                    />
                  </svg>
                  
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center chart-scale">
                    <div className="text-2xl font-bold gradient-text">
                      {((summaryData.netProfit / summaryData.totalRevenue) * 100).toFixed(1)}%
                    </div>
                    <div className="text-xs text-gray-500">Margin</div>
                  </div>
                </div>
              </div>
              
              {/* Profit Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Keuntungan Bersih</span>
                  </div>
                  <span className="text-lg font-bold text-green-600">
                    Rp {(summaryData.netProfit / 1000000).toFixed(1)}M
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Total Pendapatan</span>
                  </div>
                  <span className="text-lg font-bold text-blue-600">
                    Rp {(summaryData.totalRevenue / 1000000).toFixed(1)}M
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Total Pengeluaran</span>
                  </div>
                  <span className="text-lg font-bold text-red-600">
                    Rp {(summaryData.totalExpense / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>
              
              {/* Performance Indicators */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-100 hover-scale cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="text-lg font-bold text-yellow-600">ROI</div>
                  <div className="text-2xl font-bold text-gray-900">
                    {((summaryData.netProfit / summaryData.totalExpense) * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-100 hover-scale cursor-pointer transition-all duration-300 hover:shadow-lg">
                  <div className="text-lg font-bold text-indigo-600">Efisiensi</div>
                  <div className="text-2xl font-bold text-gray-900">{summaryData.efficiency}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crop Performance Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Performa Tanaman</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanaman</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ditanam (Kg)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dipanen (Kg)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pendapatan</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Efisiensi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {cropPerformance.map((crop, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">🌾</span>
                        <span className="text-sm font-medium text-gray-900">{crop.crop}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {crop.planted.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {crop.harvested.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                      Rp {crop.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className={`h-2 rounded-full ${
                              crop.efficiency >= 95 ? 'bg-green-500' :
                              crop.efficiency >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${crop.efficiency}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{crop.efficiency}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Insight Utama</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Performa Terbaik</p>
                  <p className="text-sm text-gray-600">Kedelai Edamame menunjukkan efisiensi tertinggi (98%)</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Trend Positif</p>
                  <p className="text-sm text-gray-600">Pendapatan meningkat 15% dibanding periode sebelumnya</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Efisiensi Tinggi</p>
                  <p className="text-sm text-gray-600">Margin keuntungan mencapai 83% dari total pendapatan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Rekomendasi</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Ekspansi Kedelai</p>
                  <p className="text-sm text-gray-600">Tingkatkan area tanam kedelai karena ROI tertinggi</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Optimasi Jagung</p>
                  <p className="text-sm text-gray-600">Evaluasi teknik budidaya jagung untuk meningkatkan efisiensi</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Diversifikasi</p>
                  <p className="text-sm text-gray-600">Pertimbangkan tanaman baru dengan potensi profit tinggi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}