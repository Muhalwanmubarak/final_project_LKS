'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import dataManager from '../../utils/dataManager'

export default function TanamanPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [showDetailView, setShowDetailView] = useState(false)
  const [selectedPlant, setSelectedPlant] = useState(null)
  const [editingPlant, setEditingPlant] = useState(null)
  const [plants, setPlants] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const [formData, setFormData] = useState({
    name: '',
    variety: '',
    plantedDate: '',
    plantedAmount: '',
    expectedHarvest: '',
    status: 'growing',
    location: '',
    cost: '',
    temperature: '',
    humidity: '',
    soilMoisture: '',
    phLevel: '',
    height: '',
    leafCount: '',
    growthRate: '',
    health: '',
    diseaseRisk: '',
    pestRisk: '',
    nutritionLevel: '',
    lastWatered: '',
    lastFertilized: '',
    lastInspected: '',
    description: ''
  })

  useEffect(() => {
    setIsVisible(true)
    loadPlants()

    // Listen for data changes
    const handleDataChange = () => {
      loadPlants()
    }

    window.addEventListener('farmingDataChanged', handleDataChange)
    
    return () => {
      window.removeEventListener('farmingDataChanged', handleDataChange)
    }
  }, [])

  const loadPlants = () => {
    setIsLoading(true)
    try {
      const plantsData = dataManager.getPlants()
      setPlants(plantsData)
    } catch (error) {
      console.error('Error loading plants:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      })
    }
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.name.trim()) {
      errors.name = 'Nama tanaman harus diisi'
    }
    
    if (!formData.variety.trim()) {
      errors.variety = 'Varietas harus diisi'
    }
    
    if (!formData.plantedDate) {
      errors.plantedDate = 'Tanggal tanam harus diisi'
    }

    if (!formData.plantedAmount || formData.plantedAmount <= 0) {
      errors.plantedAmount = 'Jumlah tanam harus diisi dan lebih dari 0'
    }

    if (!formData.location.trim()) {
      errors.location = 'Lokasi harus diisi'
    }

    if (!formData.cost || formData.cost < 0) {
      errors.cost = 'Biaya harus diisi dan tidak boleh negatif'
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
      if (editingPlant) {
        // Update existing plant
        dataManager.updatePlant(editingPlant.id, {
          ...formData,
          plantedAmount: parseInt(formData.plantedAmount),
          cost: parseFloat(formData.cost)
        })
      } else {
        // Add new plant
        dataManager.addPlant({
          ...formData,
          plantedAmount: parseInt(formData.plantedAmount),
          cost: parseFloat(formData.cost)
        })
      }
      
      // Reset form
      resetForm()
      setShowAddForm(false)
      setShowEditForm(false)
      setEditingPlant(null)
      
      // Reload plants data
      loadPlants()
      
    } catch (error) {
      console.error('Error saving plant:', error)
      setFormErrors({ submit: 'Terjadi kesalahan saat menyimpan data' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      variety: '',
      plantedDate: '',
      plantedAmount: '',
      expectedHarvest: '',
      status: 'growing',
      location: '',
      cost: '',
      temperature: '',
      humidity: '',
      soilMoisture: '',
      phLevel: '',
      height: '',
      leafCount: '',
      growthRate: '',
      health: '',
      diseaseRisk: '',
      pestRisk: '',
      nutritionLevel: '',
      lastWatered: '',
      lastFertilized: '',
      lastInspected: '',
      description: ''
    })
    setFormErrors({})
  }

  const handleViewDetail = (plant) => {
    setSelectedPlant(plant)
    setShowDetailView(true)
  }

  const handleEdit = (plant) => {
    setEditingPlant(plant)
    setFormData({
      name: plant.name || '',
      variety: plant.variety || '',
      plantedDate: plant.plantedDate || '',
      plantedAmount: plant.plantedAmount?.toString() || '',
      expectedHarvest: plant.expectedHarvest || '',
      status: plant.status || 'growing',
      location: plant.location || '',
      cost: plant.cost?.toString() || '',
      temperature: plant.temperature || '',
      humidity: plant.humidity || '',
      soilMoisture: plant.soilMoisture || '',
      phLevel: plant.phLevel || '',
      height: plant.height || '',
      leafCount: plant.leafCount || '',
      growthRate: plant.growthRate || '',
      health: plant.health || '',
      diseaseRisk: plant.diseaseRisk || '',
      pestRisk: plant.pestRisk || '',
      nutritionLevel: plant.nutritionLevel || '',
      lastWatered: plant.lastWatered || '',
      lastFertilized: plant.lastFertilized || '',
      lastInspected: plant.lastInspected || '',
      description: plant.description || ''
    })
    setShowAddForm(true)
    setFormErrors({})
  }

  const handleDelete = (plantId) => {
    try {
      dataManager.deletePlant(plantId)
      setShowDeleteConfirm(null)
      loadPlants() // Reload data after delete
    } catch (error) {
      console.error('Error deleting plant:', error)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount) => {
    if (!amount) return 'Rp 0'
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data tanaman...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      <Navigation currentPage="tanaman" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🌱 Manajemen Tanaman
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Kelola dan pantau semua tanaman Anda dengan mudah
          </p>
          
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 hover:from-green-300 hover:via-emerald-400 hover:to-teal-500 text-white px-10 py-5 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-green-500/30 focus:ring-4 focus:ring-green-500/50 transform hover:scale-110 hover:-translate-y-2 active:scale-95 relative overflow-hidden group backdrop-blur-sm border border-white/20 transition-all duration-500"
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
              <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
              <div className="absolute bottom-1/4 left-3/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{animationDelay: '700ms'}}></div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
            <span className="relative z-20 flex items-center justify-center space-x-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="font-bold tracking-wide drop-shadow-sm">Tambah Tanaman Baru</span>
            </span>
          </button>
        </div>

        {/* Plants Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {plants.map((plant, index) => (
            <div
              key={plant.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-emerald-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{plant.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    plant.status === 'growing' ? 'bg-green-100 text-green-800' :
                    plant.status === 'harvested' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {plant.status === 'growing' ? 'Tumbuh' : 
                     plant.status === 'harvested' ? 'Dipanen' : plant.status}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Varietas:</span>
                    <span className="font-medium">{plant.variety}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tanggal Tanam:</span>
                    <span className="font-medium">{formatDate(plant.plantedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Jumlah:</span>
                    <span className="font-medium">{plant.plantedAmount} unit</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lokasi:</span>
                    <span className="font-medium">{plant.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Biaya:</span>
                    <span className="font-medium">{formatCurrency(plant.cost)}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleViewDetail(plant)}
                    className="flex-1 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 hover:from-sky-300 hover:via-blue-400 hover:to-indigo-500 text-white py-2.5 px-4 rounded-2xl transition-all duration-500 text-sm font-bold shadow-2xl hover:shadow-sky-500/30 focus:ring-4 focus:ring-sky-500/50 transform hover:scale-110 hover:-translate-y-1 active:scale-95 relative overflow-hidden group backdrop-blur-sm border border-white/20"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
                      <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                    <span className="relative z-20 flex items-center justify-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span className="font-bold tracking-wide drop-shadow-sm">Detail</span>
                    </span>
                  </button>
                  <button
                    onClick={() => handleEdit(plant)}
                    className="flex-1 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 hover:from-blue-400 hover:via-indigo-500 hover:to-purple-600 text-white py-2.5 px-4 rounded-2xl transition-all duration-500 text-sm font-bold shadow-2xl hover:shadow-blue-500/30 focus:ring-4 focus:ring-blue-500/50 transform hover:scale-110 hover:-translate-y-1 active:scale-95 relative overflow-hidden group backdrop-blur-sm border border-white/20"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
                      <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                    <span className="relative z-20 flex items-center justify-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span className="font-bold tracking-wide drop-shadow-sm">Edit</span>
                    </span>
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(plant.id)}
                    className="flex-1 bg-gradient-to-br from-red-500 via-pink-500 to-rose-600 hover:from-red-400 hover:via-pink-400 hover:to-rose-500 text-white py-2.5 px-4 rounded-2xl transition-all duration-500 text-sm font-bold shadow-2xl hover:shadow-red-500/30 focus:ring-4 focus:ring-red-500/50 transform hover:scale-110 hover:-translate-y-1 active:scale-95 relative overflow-hidden group backdrop-blur-sm border border-white/20"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
                      <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                    <span className="relative z-20 flex items-center justify-center space-x-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      <span className="font-bold tracking-wide drop-shadow-sm">Hapus</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Form Modal */}
        {(showAddForm || showEditForm) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {editingPlant ? 'Edit Tanaman' : 'Tambah Tanaman Baru'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Dasar</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Tanaman *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Contoh: Padi IR64"
                        />
                        {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Varietas *
                        </label>
                        <input
                          type="text"
                          name="variety"
                          value={formData.variety}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Contoh: IR64"
                        />
                        {formErrors.variety && <p className="text-red-500 text-sm mt-1">{formErrors.variety}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal Tanam *
                        </label>
                        <input
                          type="date"
                          name="plantedDate"
                          value={formData.plantedDate}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                        {formErrors.plantedDate && <p className="text-red-500 text-sm mt-1">{formErrors.plantedDate}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Jumlah Tanam *
                        </label>
                        <input
                          type="number"
                          name="plantedAmount"
                          value={formData.plantedAmount}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Jumlah unit"
                          min="1"
                        />
                        {formErrors.plantedAmount && <p className="text-red-500 text-sm mt-1">{formErrors.plantedAmount}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Lokasi *
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Contoh: Lahan A"
                        />
                        {formErrors.location && <p className="text-red-500 text-sm mt-1">{formErrors.location}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Biaya *
                        </label>
                        <input
                          type="number"
                          name="cost"
                          value={formData.cost}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="Biaya dalam Rupiah"
                          min="0"
                        />
                        {formErrors.cost && <p className="text-red-500 text-sm mt-1">{formErrors.cost}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Perkiraan Panen
                        </label>
                        <input
                          type="date"
                          name="expectedHarvest"
                          value={formData.expectedHarvest}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Status
                        </label>
                        <select
                          name="status"
                          value={formData.status}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="growing">Tumbuh</option>
                          <option value="ready">Siap Panen</option>
                          <option value="harvested">Sudah Dipanen</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Environmental Monitoring */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Monitoring Lingkungan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Suhu (°C)
                        </label>
                        <input
                          type="number"
                          name="temperature"
                          value={formData.temperature}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="25"
                          step="0.1"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Kelembaban (%)
                        </label>
                        <input
                          type="number"
                          name="humidity"
                          value={formData.humidity}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="70"
                          min="0"
                          max="100"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Kelembaban Tanah (%)
                        </label>
                        <input
                          type="number"
                          name="soilMoisture"
                          value={formData.soilMoisture}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="60"
                          min="0"
                          max="100"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          pH Tanah
                        </label>
                        <input
                          type="number"
                          name="phLevel"
                          value={formData.phLevel}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="6.5"
                          step="0.1"
                          min="0"
                          max="14"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Growth Monitoring */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Monitoring Pertumbuhan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tinggi Tanaman (cm)
                        </label>
                        <input
                          type="number"
                          name="height"
                          value={formData.height}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="50"
                          min="0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Jumlah Daun
                        </label>
                        <input
                          type="number"
                          name="leafCount"
                          value={formData.leafCount}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                          placeholder="15"
                          min="0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tingkat Pertumbuhan
                        </label>
                        <select
                          name="growthRate"
                          value={formData.growthRate}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="">Pilih tingkat</option>
                          <option value="slow">Lambat</option>
                          <option value="normal">Normal</option>
                          <option value="fast">Cepat</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Health & Risk Assessment */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Kesehatan & Risiko</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Kondisi Kesehatan
                        </label>
                        <select
                          name="health"
                          value={formData.health}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="">Pilih kondisi</option>
                          <option value="excellent">Sangat Baik</option>
                          <option value="good">Baik</option>
                          <option value="fair">Cukup</option>
                          <option value="poor">Buruk</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Risiko Penyakit
                        </label>
                        <select
                          name="diseaseRisk"
                          value={formData.diseaseRisk}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="">Pilih risiko</option>
                          <option value="low">Rendah</option>
                          <option value="medium">Sedang</option>
                          <option value="high">Tinggi</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Risiko Hama
                        </label>
                        <select
                          name="pestRisk"
                          value={formData.pestRisk}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="">Pilih risiko</option>
                          <option value="low">Rendah</option>
                          <option value="medium">Sedang</option>
                          <option value="high">Tinggi</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tingkat Nutrisi
                        </label>
                        <select
                          name="nutritionLevel"
                          value={formData.nutritionLevel}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        >
                          <option value="">Pilih tingkat</option>
                          <option value="low">Rendah</option>
                          <option value="adequate">Cukup</option>
                          <option value="high">Tinggi</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Maintenance Records */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Catatan Perawatan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Terakhir Disiram
                        </label>
                        <input
                          type="date"
                          name="lastWatered"
                          value={formData.lastWatered}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Terakhir Dipupuk
                        </label>
                        <input
                          type="date"
                          name="lastFertilized"
                          value={formData.lastFertilized}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Terakhir Diperiksa
                        </label>
                        <input
                          type="date"
                          name="lastInspected"
                          value={formData.lastInspected}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Deskripsi & Catatan</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Deskripsi Tanaman
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="Tambahkan catatan, observasi, atau informasi penting tentang tanaman ini..."
                      />
                    </div>
                  </div>

                  {formErrors.submit && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-red-600 text-sm">{formErrors.submit}</p>
                    </div>
                  )}

                  <div className="flex space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false)
                        setShowEditForm(false)
                        setEditingPlant(null)
                        resetForm()
                      }}
                      className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex-1 py-3 px-6 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 relative overflow-hidden group disabled:opacity-50 disabled:!transform-none disabled:hover:!scale-100 text-white ${
                        editingPlant 
                          ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600'
                          : 'bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Menyimpan...</span>
                          </>
                        ) : editingPlant ? (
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
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Konfirmasi Hapus
              </h3>
              <p className="text-gray-600 mb-6">
                Apakah Anda yakin ingin menghapus tanaman ini? Data yang terkait juga akan dihapus.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Batal
                </button>
                <button
                  onClick={() => handleDelete(showDeleteConfirm)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Detail View Modal */}
        {showDetailView && selectedPlant && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Detail Tanaman</h2>
                  <button
                    onClick={() => setShowDetailView(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Dasar</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nama Tanaman:</span>
                        <span className="font-medium">{selectedPlant.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Varietas:</span>
                        <span className="font-medium">{selectedPlant.variety}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tanggal Tanam:</span>
                        <span className="font-medium">{formatDate(selectedPlant.plantedDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jumlah Tanam:</span>
                        <span className="font-medium">{selectedPlant.plantedAmount} unit</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Lokasi:</span>
                        <span className="font-medium">{selectedPlant.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Biaya:</span>
                        <span className="font-medium">{formatCurrency(selectedPlant.cost)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Perkiraan Panen:</span>
                        <span className="font-medium">{selectedPlant.expectedHarvest ? formatDate(selectedPlant.expectedHarvest) : 'Belum ditentukan'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          selectedPlant.status === 'growing' ? 'bg-green-100 text-green-800' :
                          selectedPlant.status === 'ready' ? 'bg-blue-100 text-blue-800' :
                          selectedPlant.status === 'harvested' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedPlant.status === 'growing' ? 'Tumbuh' : 
                           selectedPlant.status === 'ready' ? 'Siap Panen' :
                           selectedPlant.status === 'harvested' ? 'Sudah Dipanen' : selectedPlant.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Environmental Data */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Lingkungan</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Suhu:</span>
                        <span className="font-medium">{selectedPlant.temperature ? `${selectedPlant.temperature}°C` : 'Belum diukur'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kelembaban Udara:</span>
                        <span className="font-medium">{selectedPlant.humidity ? `${selectedPlant.humidity}%` : 'Belum diukur'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kelembaban Tanah:</span>
                        <span className="font-medium">{selectedPlant.soilMoisture ? `${selectedPlant.soilMoisture}%` : 'Belum diukur'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">pH Tanah:</span>
                        <span className="font-medium">{selectedPlant.phLevel || 'Belum diukur'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Growth Data */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Pertumbuhan</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tinggi Tanaman:</span>
                        <span className="font-medium">{selectedPlant.height ? `${selectedPlant.height} cm` : 'Belum diukur'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jumlah Daun:</span>
                        <span className="font-medium">{selectedPlant.leafCount || 'Belum dihitung'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tingkat Pertumbuhan:</span>
                        <span className="font-medium">
                          {selectedPlant.growthRate === 'slow' ? 'Lambat' :
                           selectedPlant.growthRate === 'normal' ? 'Normal' :
                           selectedPlant.growthRate === 'fast' ? 'Cepat' : 'Belum dinilai'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Health & Risk */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Kesehatan & Risiko</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kondisi Kesehatan:</span>
                        <span className={`font-medium ${
                          selectedPlant.health === 'excellent' ? 'text-green-600' :
                          selectedPlant.health === 'good' ? 'text-blue-600' :
                          selectedPlant.health === 'fair' ? 'text-yellow-600' :
                          selectedPlant.health === 'poor' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {selectedPlant.health === 'excellent' ? 'Sangat Baik' :
                           selectedPlant.health === 'good' ? 'Baik' :
                           selectedPlant.health === 'fair' ? 'Cukup' :
                           selectedPlant.health === 'poor' ? 'Buruk' : 'Belum dinilai'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Risiko Penyakit:</span>
                        <span className={`font-medium ${
                          selectedPlant.diseaseRisk === 'low' ? 'text-green-600' :
                          selectedPlant.diseaseRisk === 'medium' ? 'text-yellow-600' :
                          selectedPlant.diseaseRisk === 'high' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {selectedPlant.diseaseRisk === 'low' ? 'Rendah' :
                           selectedPlant.diseaseRisk === 'medium' ? 'Sedang' :
                           selectedPlant.diseaseRisk === 'high' ? 'Tinggi' : 'Belum dinilai'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Risiko Hama:</span>
                        <span className={`font-medium ${
                          selectedPlant.pestRisk === 'low' ? 'text-green-600' :
                          selectedPlant.pestRisk === 'medium' ? 'text-yellow-600' :
                          selectedPlant.pestRisk === 'high' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {selectedPlant.pestRisk === 'low' ? 'Rendah' :
                           selectedPlant.pestRisk === 'medium' ? 'Sedang' :
                           selectedPlant.pestRisk === 'high' ? 'Tinggi' : 'Belum dinilai'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tingkat Nutrisi:</span>
                        <span className={`font-medium ${
                          selectedPlant.nutritionLevel === 'high' ? 'text-green-600' :
                          selectedPlant.nutritionLevel === 'adequate' ? 'text-blue-600' :
                          selectedPlant.nutritionLevel === 'low' ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {selectedPlant.nutritionLevel === 'high' ? 'Tinggi' :
                           selectedPlant.nutritionLevel === 'adequate' ? 'Cukup' :
                           selectedPlant.nutritionLevel === 'low' ? 'Rendah' : 'Belum dinilai'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Maintenance Records */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Catatan Perawatan</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Terakhir Disiram:</span>
                        <span className="font-medium">{selectedPlant.lastWatered ? formatDate(selectedPlant.lastWatered) : 'Belum dicatat'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Terakhir Dipupuk:</span>
                        <span className="font-medium">{selectedPlant.lastFertilized ? formatDate(selectedPlant.lastFertilized) : 'Belum dicatat'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Terakhir Diperiksa:</span>
                        <span className="font-medium">{selectedPlant.lastInspected ? formatDate(selectedPlant.lastInspected) : 'Belum dicatat'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  {selectedPlant.description && (
                    <div className="lg:col-span-2">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Deskripsi & Catatan</h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700 whitespace-pre-wrap">{selectedPlant.description}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-4 pt-6 mt-6 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowDetailView(false)
                      handleEdit(selectedPlant)
                    }}
                    className="bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 hover:from-blue-400 hover:via-indigo-500 hover:to-purple-600 text-white px-10 py-4 rounded-2xl transition-all duration-500 font-bold shadow-2xl hover:shadow-blue-500/30 focus:ring-4 focus:ring-blue-500/50 transform hover:scale-110 hover:-translate-y-1 active:scale-95 relative overflow-hidden group backdrop-blur-sm border border-white/20"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
                      <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '400ms'}}></div>
                      <div className="absolute bottom-1/4 left-3/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" style={{animationDelay: '800ms'}}></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                    <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-20 flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      <span className="font-bold tracking-wide drop-shadow-sm">Edit Tanaman</span>
                    </span>
                  </button>
                  <button
                    onClick={() => setShowDetailView(false)}
                    className="bg-gradient-to-br from-slate-100 via-gray-100 to-zinc-200 hover:from-slate-50 hover:via-gray-50 hover:to-zinc-100 text-slate-700 border-slate-300/50 shadow-xl hover:shadow-slate-500/20 focus:ring-4 focus:ring-slate-500/30 transform hover:scale-110 hover:-translate-y-1 active:scale-95 px-8 py-3 rounded-2xl transition-all duration-500 font-bold backdrop-blur-sm border border-white/20 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-slate-400 rounded-full animate-ping" style={{animationDelay: '0ms'}}></div>
                      <div className="absolute bottom-1/4 right-1/4 w-0.5 h-0.5 bg-slate-400 rounded-full animate-ping" style={{animationDelay: '300ms'}}></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                    <span className="relative z-20 flex items-center justify-center space-x-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="font-bold tracking-wide drop-shadow-sm">Tutup</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}