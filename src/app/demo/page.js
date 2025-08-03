'use client'
import React, { useState } from 'react'
import Navigation from '../../components/Navigation'
import useFarmingData from '../../hooks/useFarmingData'

export default function DemoPage() {
  const {
    plants,
    harvests,
    revenues,
    expenses,
    reportData,
    isLoading,
    addPlant,
    addHarvest,
    addRevenue,
    formatCurrency,
    formatDate
  } = useFarmingData()

  const [showDemo, setShowDemo] = useState(false)
  const [demoStep, setDemoStep] = useState(0)
  const [chartData, setChartData] = useState({
    revenue: [],
    expenses: [],
    profit: []
  })

  const demoSteps = [
    {
      title: "Tambah Tanaman Baru",
      description: "Menambahkan tanaman baru akan otomatis menambah biaya ke pengeluaran",
      action: () => {
        addPlant({
          name: 'Demo Padi',
          variety: 'IR64',
          plantedDate: new Date().toISOString().split('T')[0],
          plantedAmount: 500,
          expectedHarvest: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'growing',
          location: 'Lahan Demo',
          cost: 1500000
        })
      }
    },
    {
      title: "Tambah Panen",
      description: "Menambahkan panen akan otomatis menambah pendapatan",
      action: () => {
        if (plants.length > 0) {
          const plant = plants[0]
          addHarvest({
            plantId: plant.id,
            plantName: plant.name,
            harvestDate: new Date().toISOString().split('T')[0],
            amount: 750,
            quality: 'A',
            pricePerKg: 8500,
            notes: 'Demo panen otomatis'
          })
        }
      }
    },
    {
      title: "Tambah Pendapatan Manual",
      description: "Menambahkan pendapatan dari sumber lain",
      action: () => {
        addRevenue({
          date: new Date().toISOString().split('T')[0],
          source: 'Demo Subsidi Pemerintah',
          amount: 2000000,
          category: 'subsidy',
          description: 'Demo bantuan subsidi'
        })
      }
    }
  ]

  const updateChartData = () => {
    if (reportData) {
      const timestamp = new Date().toLocaleTimeString()
      setChartData(prev => ({
        revenue: [...prev.revenue.slice(-9), { time: timestamp, value: reportData.totalRevenue }],
        expenses: [...prev.expenses.slice(-9), { time: timestamp, value: reportData.totalExpenses }],
        profit: [...prev.profit.slice(-9), { time: timestamp, value: reportData.netProfit }]
      }))
    }
  }

  const runDemo = async () => {
    setShowDemo(true)
    setDemoStep(0)
    
    // Initialize chart with current data
    updateChartData()
    
    for (let i = 0; i < demoSteps.length; i++) {
      setDemoStep(i)
      await new Promise(resolve => setTimeout(resolve, 2000))
      demoSteps[i].action()
      await new Promise(resolve => setTimeout(resolve, 500))
      // Update chart after each action
      updateChartData()
      await new Promise(resolve => setTimeout(resolve, 1500))
    }
    
    setDemoStep(demoSteps.length)
    setTimeout(() => {
      setShowDemo(false)
      setDemoStep(0)
    }, 3000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      <Navigation currentPage="demo" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Demo Integrasi Data Real-time
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Lihat bagaimana perubahan data di tanaman, panen, dan pendapatan mempengaruhi laporan secara real-time
          </p>
          
          <button
            onClick={runDemo}
            disabled={showDemo}
            className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
          >
            {showDemo ? 'Demo Berjalan...' : 'Jalankan Demo'}
          </button>
        </div>

        {/* Demo Progress */}
        {showDemo && (
          <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-200 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Progress Demo</h3>
              <span className="text-sm text-gray-500">{demoStep + 1} / {demoSteps.length}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((demoStep + 1) / demoSteps.length) * 100}%` }}
              ></div>
            </div>
            
            {demoStep < demoSteps.length && (
              <div className="text-center">
                <h4 className="font-semibold text-emerald-600 mb-2">
                  {demoSteps[demoStep].title}
                </h4>
                <p className="text-gray-600">
                  {demoSteps[demoStep].description}
                </p>
              </div>
            )}
            
            {demoStep >= demoSteps.length && (
              <div className="text-center">
                <h4 className="font-semibold text-green-600 mb-2">
                  ✅ Demo Selesai!
                </h4>
                <p className="text-gray-600">
                  Periksa halaman laporan untuk melihat perubahan data
                </p>
              </div>
            )}
          </div>
        )}

        {/* Real-time Chart */}
        {showDemo && chartData.revenue.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-200 mb-8 animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Grafik Real-time Selama Demo</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-green-800 mb-3">Pendapatan</h4>
                <div className="h-32 relative">
                  <svg className="w-full h-full" viewBox="0 0 300 120">
                    {chartData.revenue.map((point, index) => {
                      if (index === 0) return null
                      const prevPoint = chartData.revenue[index - 1]
                      const x1 = (index - 1) * (300 / Math.max(chartData.revenue.length - 1, 1))
                      const maxValue = Math.max(...chartData.revenue.map(p => p.value), 1)
                      const y1 = 120 - (prevPoint.value / maxValue) * 100
                      const x2 = index * (300 / Math.max(chartData.revenue.length - 1, 1))
                      const y2 = 120 - (point.value / maxValue) * 100
                      
                      return (
                        <line
                          key={index}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#10b981"
                          strokeWidth="2"
                          fill="none"
                        />
                      )
                    })}
                    {chartData.revenue.map((point, index) => {
                      const x = index * (300 / Math.max(chartData.revenue.length - 1, 1))
                      const maxValue = Math.max(...chartData.revenue.map(p => p.value), 1)
                      const y = 120 - (point.value / maxValue) * 100
                      
                      return (
                        <circle
                          key={index}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#10b981"
                        />
                      )
                    })}
                  </svg>
                </div>
                <div className="text-xs text-green-600 mt-2">
                  {formatCurrency(chartData.revenue[chartData.revenue.length - 1]?.value || 0)}
                </div>
              </div>

              {/* Expenses Chart */}
              <div className="bg-red-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-red-800 mb-3">Pengeluaran</h4>
                <div className="h-32 relative">
                  <svg className="w-full h-full" viewBox="0 0 300 120">
                    {chartData.expenses.map((point, index) => {
                      if (index === 0) return null
                      const prevPoint = chartData.expenses[index - 1]
                      const x1 = (index - 1) * (300 / Math.max(chartData.expenses.length - 1, 1))
                      const maxValue = Math.max(...chartData.expenses.map(p => p.value), 1)
                      const y1 = 120 - (prevPoint.value / maxValue) * 100
                      const x2 = index * (300 / Math.max(chartData.expenses.length - 1, 1))
                      const y2 = 120 - (point.value / maxValue) * 100
                      
                      return (
                        <line
                          key={index}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#ef4444"
                          strokeWidth="2"
                          fill="none"
                        />
                      )
                    })}
                    {chartData.expenses.map((point, index) => {
                      const x = index * (300 / Math.max(chartData.expenses.length - 1, 1))
                      const maxValue = Math.max(...chartData.expenses.map(p => p.value), 1)
                      const y = 120 - (point.value / maxValue) * 100
                      
                      return (
                        <circle
                          key={index}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#ef4444"
                        />
                      )
                    })}
                  </svg>
                </div>
                <div className="text-xs text-red-600 mt-2">
                  {formatCurrency(chartData.expenses[chartData.expenses.length - 1]?.value || 0)}
                </div>
              </div>

              {/* Profit Chart */}
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-800 mb-3">Keuntungan Bersih</h4>
                <div className="h-32 relative">
                  <svg className="w-full h-full" viewBox="0 0 300 120">
                    {chartData.profit.map((point, index) => {
                      if (index === 0) return null
                      const prevPoint = chartData.profit[index - 1]
                      const x1 = (index - 1) * (300 / Math.max(chartData.profit.length - 1, 1))
                      const maxValue = Math.max(...chartData.profit.map(p => Math.abs(p.value)), 1)
                      const minValue = Math.min(...chartData.profit.map(p => p.value), 0)
                      const range = maxValue - minValue
                      const y1 = 120 - ((prevPoint.value - minValue) / range) * 100
                      const x2 = index * (300 / Math.max(chartData.profit.length - 1, 1))
                      const y2 = 120 - ((point.value - minValue) / range) * 100
                      
                      return (
                        <line
                          key={index}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="#3b82f6"
                          strokeWidth="2"
                          fill="none"
                        />
                      )
                    })}
                    {chartData.profit.map((point, index) => {
                      const x = index * (300 / Math.max(chartData.profit.length - 1, 1))
                      const maxValue = Math.max(...chartData.profit.map(p => Math.abs(p.value)), 1)
                      const minValue = Math.min(...chartData.profit.map(p => p.value), 0)
                      const range = maxValue - minValue
                      const y = 120 - ((point.value - minValue) / range) * 100
                      
                      return (
                        <circle
                          key={index}
                          cx={x}
                          cy={y}
                          r="3"
                          fill="#3b82f6"
                        />
                      )
                    })}
                  </svg>
                </div>
                <div className="text-xs text-blue-600 mt-2">
                  {formatCurrency(chartData.profit[chartData.profit.length - 1]?.value || 0)}
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <div className="flex justify-center items-center space-x-6 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Pendapatan</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Pengeluaran</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Keuntungan</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Grafik menunjukkan perubahan data secara real-time selama demo berlangsung
              </p>
              <div className="mt-2 flex justify-center">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-emerald-600 font-medium">LIVE</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Current Data Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Summary Stats */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Ringkasan Data Saat Ini</h3>
            
            {reportData && (
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-emerald-50 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">
                    {reportData.totalPlants}
                  </div>
                  <div className="text-sm text-gray-600">Total Tanaman</div>
                </div>
                
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {reportData.totalHarvest.toLocaleString()} Kg
                  </div>
                  <div className="text-sm text-gray-600">Total Panen</div>
                </div>
                
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {formatCurrency(reportData.totalRevenue)}
                  </div>
                  <div className="text-sm text-gray-600">Total Pendapatan</div>
                </div>
                
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {formatCurrency(reportData.netProfit)}
                  </div>
                  <div className="text-sm text-gray-600">Keuntungan Bersih</div>
                </div>
              </div>
            )}
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Aktivitas Terbaru</h3>
            
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {/* Recent Plants */}
              {plants.slice(-3).map(plant => (
                <div key={`plant-${plant.id}`} className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-lg">
                  <span className="text-2xl">🌱</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Tanaman: {plant.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(plant.plantedDate)} • {formatCurrency(plant.cost)}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* Recent Harvests */}
              {harvests.slice(-3).map(harvest => (
                <div key={`harvest-${harvest.id}`} className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <span className="text-2xl">🌾</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Panen: {harvest.plantName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(harvest.harvestDate)} • {harvest.amount} Kg • {formatCurrency(harvest.totalValue)}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* Recent Revenues */}
              {revenues.slice(-3).map(revenue => (
                <div key={`revenue-${revenue.id}`} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <span className="text-2xl">💰</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {revenue.source}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(revenue.date)} • {formatCurrency(revenue.amount)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Cara Kerja Integrasi Data
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🌱</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">1. Tambah Tanaman</h4>
              <p className="text-sm text-gray-600">
                Saat menambah tanaman dengan biaya, otomatis akan menambah pengeluaran dan mempengaruhi laporan
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🌾</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">2. Catat Panen</h4>
              <p className="text-sm text-gray-600">
                Panen otomatis menambah pendapatan berdasarkan jumlah × harga per kg dan update grafik
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📊</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">3. Lihat Laporan</h4>
              <p className="text-sm text-gray-600">
                Semua perubahan langsung terlihat di laporan dengan grafik yang update real-time
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}