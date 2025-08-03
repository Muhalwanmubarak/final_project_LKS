'use client'
import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import dataManager from '../../utils/dataManager'

export default function PendapatanPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [revenueData, setRevenueData] = useState([])
  const [expenseData, setExpenseData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingTransaction, setEditingTransaction] = useState(null)

  const [formData, setFormData] = useState({
    date: '',
    source: '',
    amount: '',
    category: 'other',
    description: '',
    type: 'revenue'
  })

  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)
  const [showDetailView, setShowDetailView] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  
  // Chart states
  const [chartPeriod, setChartPeriod] = useState('month') // 'day', 'month', 'year'
  const [chartData, setChartData] = useState({
    labels: [],
    revenue: [],
    expenses: [],
    profit: []
  })
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)

  const generateChartData = useCallback((revenues, expenses) => {
    const allData = [
      ...revenues.map(r => ({ ...r, type: 'revenue' })),
      ...expenses.map(e => ({ ...e, type: 'expense' }))
    ]

    let labels = []
    let revenueData = []
    let expenseData = []
    let profitData = []

    if (chartPeriod === 'day') {
      // Last 30 days
      const today = new Date()
      for (let i = 29; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        const dateStr = date.toISOString().split('T')[0]
        
        labels.push(date.getDate().toString())
        
        const dayRevenue = allData
          .filter(item => item.type === 'revenue' && item.date === dateStr)
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        const dayExpense = allData
          .filter(item => item.type === 'expense' && item.date === dateStr)
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        revenueData.push(dayRevenue)
        expenseData.push(dayExpense)
        profitData.push(dayRevenue - dayExpense)
      }
    } else if (chartPeriod === 'month') {
      // 12 months of selected year
      const months = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ]
      
      for (let month = 1; month <= 12; month++) {
        labels.push(months[month - 1])
        
        const monthRevenue = allData
          .filter(item => {
            if (item.type !== 'revenue') return false
            const itemDate = new Date(item.date)
            return itemDate.getFullYear() === selectedYear && itemDate.getMonth() + 1 === month
          })
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        const monthExpense = allData
          .filter(item => {
            if (item.type !== 'expense') return false
            const itemDate = new Date(item.date)
            return itemDate.getFullYear() === selectedYear && itemDate.getMonth() + 1 === month
          })
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        revenueData.push(monthRevenue)
        expenseData.push(monthExpense)
        profitData.push(monthRevenue - monthExpense)
      }
    } else if (chartPeriod === 'year') {
      // Last 5 years
      const currentYear = new Date().getFullYear()
      for (let year = currentYear - 4; year <= currentYear; year++) {
        labels.push(year.toString())
        
        const yearRevenue = allData
          .filter(item => {
            if (item.type !== 'revenue') return false
            const itemDate = new Date(item.date)
            return itemDate.getFullYear() === year
          })
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        const yearExpense = allData
          .filter(item => {
            if (item.type !== 'expense') return false
            const itemDate = new Date(item.date)
            return itemDate.getFullYear() === year
          })
          .reduce((sum, item) => sum + (item.amount || 0), 0)
        
        revenueData.push(yearRevenue)
        expenseData.push(yearExpense)
        profitData.push(yearRevenue - yearExpense)
      }
    }

    setChartData({
      labels,
      revenue: revenueData,
      expenses: expenseData,
      profit: profitData
    })
  }, [chartPeriod, selectedYear])



  // Update chart when period or filters change
  useEffect(() => {
    if (revenueData.length > 0 || expenseData.length > 0) {
      generateChartData(revenueData, expenseData)
    }
  }, [chartPeriod, selectedYear, selectedMonth, revenueData, expenseData, generateChartData])

  // Initial data load
  useEffect(() => {
    setIsVisible(true)
    
    const loadInitialData = () => {
      setIsLoading(true)
      try {
        const revenues = dataManager.getRevenues()
        const expenses = dataManager.getExpenses()
        setRevenueData(revenues)
        setExpenseData(expenses)
        generateChartData(revenues, expenses)
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialData()

    // Listen for data changes
    const handleDataChange = () => {
      loadInitialData()
    }

    window.addEventListener('farmingDataChanged', handleDataChange)
    
    return () => {
      window.removeEventListener('farmingDataChanged', handleDataChange)
    }
  }, [generateChartData])

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.date) {
      errors.date = 'Tanggal harus diisi'
    }
    
    if (!formData.source.trim()) {
      errors.source = 'Sumber harus diisi'
    }
    
    if (!formData.amount || formData.amount <= 0) {
      errors.amount = 'Jumlah harus diisi dan lebih dari 0'
    }
    
    return errors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateForm()
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setIsSubmitting(true)
    
    try {
      if (formData.type === 'revenue') {
        if (editingTransaction) {
          // Update existing revenue
          dataManager.updateRevenue(editingTransaction.id, {
            date: formData.date,
            source: formData.source,
            amount: parseFloat(formData.amount),
            category: formData.category,
            description: formData.description
          })
        } else {
          // Add new revenue
          dataManager.addRevenue({
            date: formData.date,
            source: formData.source,
            amount: parseFloat(formData.amount),
            category: formData.category,
            description: formData.description
          })
        }
      } else {
        // Handle expense
        if (editingTransaction) {
          // Update existing expense
          dataManager.updateExpense(editingTransaction.id, {
            date: formData.date,
            description: formData.source,
            amount: parseFloat(formData.amount),
            category: formData.category
          })
        } else {
          // Add new expense
          dataManager.addExpense({
            date: formData.date,
            description: formData.source,
            amount: parseFloat(formData.amount),
            category: formData.category
          })
        }
      }
      
      // Reset form
      setFormData({
        date: '',
        source: '',
        amount: '',
        category: 'other',
        description: '',
        type: 'revenue'
      })
      setFormErrors({})
      setShowAddTransaction(false)
      setShowEditForm(false)
      setEditingTransaction(null)
      
      // Reload data
      const revenues = dataManager.getRevenues()
      const expenses = dataManager.getExpenses()
      setRevenueData(revenues)
      setExpenseData(expenses)
      generateChartData(revenues, expenses)
      
    } catch (error) {
      console.error('Error saving transaction:', error)
      setFormErrors({ submit: 'Terjadi kesalahan saat menyimpan data' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleViewDetail = (transaction) => {
    setSelectedTransaction(transaction)
    setShowDetailView(true)
  }

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction)
    setFormData({
      date: transaction.date,
      source: transaction.source || transaction.description,
      amount: Math.abs(transaction.amount).toString(),
      category: transaction.category || 'other',
      description: transaction.description || '',
      type: transaction.type || 'revenue'
    })
    setShowAddTransaction(true)
  }

  const handleDelete = (transactionData) => {
    try {
      if (transactionData.type === 'revenue') {
        dataManager.deleteRevenue(transactionData.id)
      } else {
        dataManager.deleteExpense(transactionData.id)
      }
      setShowDeleteConfirm(null)
      // Reload data after delete
      const revenues = dataManager.getRevenues()
      const expenses = dataManager.getExpenses()
      setRevenueData(revenues)
      setExpenseData(expenses)
      generateChartData(revenues, expenses)
    } catch (error) {
      console.error('Error deleting transaction:', error)
    }
  }

  const cancelEdit = () => {
    setEditingTransaction(null)
    setFormData({
      date: '',
      source: '',
      amount: '',
      category: 'other',
      description: '',
      type: 'revenue'
    })
    setShowAddTransaction(false)
    setFormErrors({})
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Kalkulasi statistik
  const totalRevenue = revenueData.reduce((sum, item) => sum + (item.amount || 0), 0)
  const totalExpense = expenseData.reduce((sum, item) => sum + (item.amount || 0), 0)
  const netProfit = totalRevenue - totalExpense
  const profitMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Money Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xl opacity-10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 8}s`
            }}
          >
            💰
          </div>
        ))}
        
        {/* Chart Pattern */}
        <div className="absolute inset-0 bg-chart-pattern opacity-5"></div>
        
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
      </div>

      {/* Navigation */}
      <Navigation currentPage="pendapatan" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pendapatan</h1>
            <p className="text-gray-600">Monitor keuangan dan profitabilitas usaha</p>
          </div>
          <button 
            onClick={() => {
              if (editingTransaction) {
                cancelEdit()
              } else {
                setShowAddTransaction(!showAddTransaction)
              }
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>{editingTransaction ? 'Batal Edit' : 'Tambah Transaksi'}</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                +15%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              Rp {(totalRevenue / 1000000).toFixed(1)}M
            </h3>
            <p className="text-sm text-gray-600">Total Pendapatan</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">💸</span>
              </div>
              <span className="text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">
                +8%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              Rp {(totalExpense / 1000000).toFixed(1)}M
            </h3>
            <p className="text-sm text-gray-600">Total Pengeluaran</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📈</span>
              </div>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                {profitMargin}%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              Rp {(netProfit / 1000000).toFixed(1)}M
            </h3>
            <p className="text-sm text-gray-600">Keuntungan Bersih</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl hover:scale-105 transition-all duration-300 hover-lift">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <span className="text-sm font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                {revenueData.length}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {((netProfit / totalExpense) * 100).toFixed(0)}%
            </h3>
            <p className="text-sm text-gray-600">ROI</p>
          </div>
        </div>

        {/* Advanced Charts Section */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Analisis Keuangan</h2>
              <p className="text-gray-600">Grafik pendapatan dan pengeluaran berdasarkan periode</p>
            </div>
            
            {/* Chart Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4 lg:mt-0">
              {/* Period Selector */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setChartPeriod('day')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    chartPeriod === 'day'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Harian
                </button>
                <button
                  onClick={() => setChartPeriod('month')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    chartPeriod === 'month'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Bulanan
                </button>
                <button
                  onClick={() => setChartPeriod('year')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    chartPeriod === 'year'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Tahunan
                </button>
              </div>

              {/* Year Selector for Monthly View */}
              {chartPeriod === 'month' && (
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Chart Container */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Main Chart */}
            <div className="xl:col-span-2">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Grafik {chartPeriod === 'day' ? 'Harian (30 Hari Terakhir)' : 
                          chartPeriod === 'month' ? `Bulanan ${selectedYear}` : 
                          'Tahunan (5 Tahun Terakhir)'}
                </h3>
                
                <div className="h-80 relative">
                  <svg className="w-full h-full" viewBox="0 0 800 300">
                    {/* Grid Lines */}
                    {[0, 1, 2, 3, 4].map(i => (
                      <line
                        key={`grid-${i}`}
                        x1="60"
                        y1={60 + i * 48}
                        x2="740"
                        y2={60 + i * 48}
                        stroke="#e5e7eb"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                      />
                    ))}
                    
                    {/* Y-axis */}
                    <line x1="60" y1="60" x2="60" y2="252" stroke="#6b7280" strokeWidth="2"/>
                    {/* X-axis */}
                    <line x1="60" y1="252" x2="740" y2="252" stroke="#6b7280" strokeWidth="2"/>
                    
                    {/* Chart Data */}
                    {chartData.labels.length > 0 && (
                      <>
                        {/* Revenue Line */}
                        {chartData.revenue.map((value, index) => {
                          if (index === 0) return null
                          const prevValue = chartData.revenue[index - 1]
                          const maxValue = Math.max(...chartData.revenue, ...chartData.expenses, 1)
                          
                          const x1 = 60 + ((index - 1) * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y1 = 252 - ((prevValue / maxValue) * 192)
                          const x2 = 60 + (index * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y2 = 252 - ((value / maxValue) * 192)
                          
                          return (
                            <line
                              key={`revenue-line-${index}`}
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke="#10b981"
                              strokeWidth="3"
                              fill="none"
                            />
                          )
                        })}
                        
                        {/* Expense Line */}
                        {chartData.expenses.map((value, index) => {
                          if (index === 0) return null
                          const prevValue = chartData.expenses[index - 1]
                          const maxValue = Math.max(...chartData.revenue, ...chartData.expenses, 1)
                          
                          const x1 = 60 + ((index - 1) * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y1 = 252 - ((prevValue / maxValue) * 192)
                          const x2 = 60 + (index * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y2 = 252 - ((value / maxValue) * 192)
                          
                          return (
                            <line
                              key={`expense-line-${index}`}
                              x1={x1}
                              y1={y1}
                              x2={x2}
                              y2={y2}
                              stroke="#ef4444"
                              strokeWidth="3"
                              fill="none"
                            />
                          )
                        })}
                        
                        {/* Data Points */}
                        {chartData.revenue.map((value, index) => {
                          const maxValue = Math.max(...chartData.revenue, ...chartData.expenses, 1)
                          const x = 60 + (index * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y = 252 - ((value / maxValue) * 192)
                          
                          return (
                            <circle
                              key={`revenue-point-${index}`}
                              cx={x}
                              cy={y}
                              r="4"
                              fill="#10b981"
                              stroke="white"
                              strokeWidth="2"
                            />
                          )
                        })}
                        
                        {chartData.expenses.map((value, index) => {
                          const maxValue = Math.max(...chartData.revenue, ...chartData.expenses, 1)
                          const x = 60 + (index * (680 / Math.max(chartData.labels.length - 1, 1)))
                          const y = 252 - ((value / maxValue) * 192)
                          
                          return (
                            <circle
                              key={`expense-point-${index}`}
                              cx={x}
                              cy={y}
                              r="4"
                              fill="#ef4444"
                              stroke="white"
                              strokeWidth="2"
                            />
                          )
                        })}
                        
                        {/* X-axis Labels */}
                        {chartData.labels.map((label, index) => {
                          const x = 60 + (index * (680 / Math.max(chartData.labels.length - 1, 1)))
                          return (
                            <text
                              key={`label-${index}`}
                              x={x}
                              y="270"
                              textAnchor="middle"
                              className="text-xs fill-gray-600"
                            >
                              {label}
                            </text>
                          )
                        })}
                        
                        {/* Y-axis Labels */}
                        {[0, 1, 2, 3, 4].map(i => {
                          const maxValue = Math.max(...chartData.revenue, ...chartData.expenses, 1)
                          const value = (maxValue / 4) * (4 - i)
                          return (
                            <text
                              key={`y-label-${i}`}
                              x="50"
                              y={65 + i * 48}
                              textAnchor="end"
                              className="text-xs fill-gray-600"
                            >
                              {value > 1000000 ? `${(value / 1000000).toFixed(1)}M` : 
                               value > 1000 ? `${(value / 1000).toFixed(0)}K` : 
                               value.toFixed(0)}
                            </text>
                          )
                        })}
                      </>
                    )}
                  </svg>
                </div>
                
                {/* Legend */}
                <div className="flex justify-center space-x-6 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Pendapatan</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Pengeluaran</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Stats */}
            <div className="space-y-4">
              {/* Period Summary */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-emerald-800 mb-3">
                  Ringkasan {chartPeriod === 'day' ? 'Harian' : chartPeriod === 'month' ? 'Bulanan' : 'Tahunan'}
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Pendapatan:</span>
                    <span className="text-sm font-medium text-emerald-600">
                      Rp {(chartData.revenue.reduce((a, b) => a + b, 0) / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Pengeluaran:</span>
                    <span className="text-sm font-medium text-red-600">
                      Rp {(chartData.expenses.reduce((a, b) => a + b, 0) / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-emerald-200">
                    <span className="text-sm font-medium text-gray-700">Keuntungan Bersih:</span>
                    <span className={`text-sm font-bold ${
                      (chartData.revenue.reduce((a, b) => a + b, 0) - chartData.expenses.reduce((a, b) => a + b, 0)) >= 0 
                        ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      Rp {((chartData.revenue.reduce((a, b) => a + b, 0) - chartData.expenses.reduce((a, b) => a + b, 0)) / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              </div>

              {/* Trend Analysis */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-800 mb-3">Analisis Tren</h4>
                <div className="space-y-2">
                  {(() => {
                    const revenueGrowth = chartData.revenue.length > 1 ? 
                      ((chartData.revenue[chartData.revenue.length - 1] - chartData.revenue[chartData.revenue.length - 2]) / 
                       Math.max(chartData.revenue[chartData.revenue.length - 2], 1)) * 100 : 0
                    
                    const expenseGrowth = chartData.expenses.length > 1 ? 
                      ((chartData.expenses[chartData.expenses.length - 1] - chartData.expenses[chartData.expenses.length - 2]) / 
                       Math.max(chartData.expenses[chartData.expenses.length - 2], 1)) * 100 : 0
                    
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Tren Pendapatan:</span>
                          <span className={`text-sm font-medium flex items-center ${
                            revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {revenueGrowth >= 0 ? '↗' : '↘'} {Math.abs(revenueGrowth).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Tren Pengeluaran:</span>
                          <span className={`text-sm font-medium flex items-center ${
                            expenseGrowth <= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {expenseGrowth >= 0 ? '↗' : '↘'} {Math.abs(expenseGrowth).toFixed(1)}%
                          </span>
                        </div>
                      </>
                    )
                  })()}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-purple-800 mb-3">Aksi Cepat</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => setShowAddTransaction(true)}
                    className="w-full text-left text-sm text-purple-600 hover:text-purple-800 transition-colors"
                  >
                    + Tambah Transaksi
                  </button>
                  <button
                    onClick={() => window.open('/laporan', '_blank')}
                    className="w-full text-left text-sm text-purple-600 hover:text-purple-800 transition-colors"
                  >
                    📊 Lihat Laporan Detail
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Transaction Form */}
        {showAddTransaction && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {editingTransaction ? 'Edit Transaksi' : 'Tambah Transaksi Baru'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal</label>
                <input 
                  type="date" 
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Transaksi</label>
                <select 
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                >
                  <option value="revenue">Pemasukan</option>
                  <option value="expense">Pengeluaran</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Keterangan</label>
                <input 
                  type="text" 
                  name="source"
                  value={formData.source}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                  placeholder="Contoh: Penjualan Padi IR64" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah (Rp)</label>
                <input 
                  type="number" 
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                  placeholder="0" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                >
                  <option value="other">Lainnya</option>
                  <option value="harvest">Panen</option>
                  <option value="subsidy">Subsidi</option>
                  <option value="investment">Investasi</option>
                  <option value="operational">Operasional</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                  placeholder="Deskripsi tambahan (opsional)" 
                />
              </div>
              <div className="flex items-end">
                <div className="flex space-x-4 w-full">
                  <button 
                    type="submit"
                    className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 relative overflow-hidden group text-white ${
                      editingTransaction 
                        ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600'
                        : 'bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      {editingTransaction ? (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                          <span>Update</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Simpan</span>
                        </>
                      )}
                    </span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => editingTransaction ? cancelEdit() : setShowAddTransaction(false)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Riwayat Transaksi</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keterangan</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jenis</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  ...revenueData.map(item => ({ ...item, type: 'revenue' })),
                  ...expenseData.map(item => ({ ...item, type: 'expense' }))
                ]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 10)
                .map((transaction) => (
                  <tr key={`${transaction.type}-${transaction.id}`} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">
                          {transaction.type === 'revenue' ? '💰' : '💸'}
                        </span>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {transaction.source || transaction.description}
                          </div>
                          {transaction.description && transaction.source && (
                            <div className="text-xs text-gray-500">{transaction.description}</div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                        {transaction.category || 'other'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      transaction.type === 'revenue' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'revenue' ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        transaction.type === 'revenue' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {transaction.type === 'revenue' ? 'Pemasukan' : 'Pengeluaran'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleViewDetail(transaction)}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 text-xs"
                        >
                          Detail
                        </button>
                        <button
                          onClick={() => handleEdit(transaction)}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm({ id: transaction.id, type: transaction.type })}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 text-xs"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Konfirmasi Hapus</h3>
              <p className="text-gray-600 mb-6">
                Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => handleDelete(showDeleteConfirm)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Hapus
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Transaction Detail Modal */}
        {showDetailView && selectedTransaction && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-lg w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Detail Transaksi</h2>
                  <button
                    onClick={() => setShowDetailView(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${
                      selectedTransaction.type === 'revenue' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedTransaction.type === 'revenue' ? '+' : '-'}{formatCurrency(Math.abs(selectedTransaction.amount))}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      selectedTransaction.type === 'revenue' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedTransaction.type === 'revenue' ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Tanggal:</span>
                      <div className="font-medium">{formatDate(selectedTransaction.date)}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Keterangan:</span>
                      <div className="font-medium">{selectedTransaction.source || selectedTransaction.description || '-'}</div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Kategori:</span>
                      <div className="font-medium">{selectedTransaction.category || 'other'}</div>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-4 border-t">
                    <button
                      onClick={() => {
                        setShowDetailView(false)
                        handleEdit(selectedTransaction)
                      }}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setShowDetailView(false)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Financial Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Income Sources */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Sumber Pendapatan</h2>
            <div className="space-y-4">
              {revenueData
                .filter(item => item.type === 'income')
                .slice(0, 5)
                .map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-gray-900">{item.source}</p>
                        <p className="text-sm text-gray-600">{item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium text-green-600">
                      Rp {(item.amount / 1000000).toFixed(1)}M
                    </span>
                  </div>
                ))
              }
            </div>
          </div>

          {/* Expense Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Breakdown Pengeluaran</h2>
            <div className="space-y-4">
              {revenueData
                .filter(item => item.type === 'expense')
                .map((expense, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-gray-900">{expense.source}</p>
                        <p className="text-sm text-gray-600">{expense.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium text-red-600">
                      Rp {Math.abs(expense.amount).toLocaleString()}
                    </span>
                  </div>
                ))
              }
              
              {/* Total */}
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <span className="font-semibold text-gray-900">Total Pengeluaran</span>
                <span className="font-bold text-red-600">Rp {(totalExpense / 1000000).toFixed(1)}M</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}