'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Navigation from '../../components/Navigation'
import LoadingSpinner from '../../components/LoadingSpinner'
import dataManager from '../../utils/dataManager'

export default function PanenPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [harvests, setHarvests] = useState([])
  const [plants, setPlants] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingHarvest, setEditingHarvest] = useState(null)

  const [formData, setFormData] = useState({
    plantId: '',
    plantName: '',
    harvestDate: '',
    amount: '',
    quality: 'A',
    pricePerKg: '',
    notes: ''
  })

  const [formErrors, setFormErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

  const [sensorData, setSensorData] = useState({
    weight: 0,
    isConnected: true,
    lastUpdate: new Date().toLocaleTimeString()
  })

  useEffect(() => {
    setIsVisible(true)
    loadData()

    // Listen for data changes
    const handleDataChange = () => {
      loadData()
    }

    window.addEventListener('farmingDataChanged', handleDataChange)
    
    // Simulate sensor data updates
    const interval = setInterval(() => {
      setSensorData(prev => ({
        ...prev,
        weight: Math.floor(Math.random() * 50) + 950,
        lastUpdate: new Date().toLocaleTimeString()
      }))
    }, 3000)

    return () => {
      window.removeEventListener('farmingDataChanged', handleDataChange)
      clearInterval(interval)
    }
  }, [])

  const loadData = () => {
    setIsLoading(true)
    try {
      const harvestsData = dataManager.getHarvests()
      const plantsData = dataManager.getPlants()
      setHarvests(harvestsData)
      setPlants(plantsData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.plantId) {
      errors.plantId = 'Pilih tanaman'
    }
    
    if (!formData.harvestDate) {
      errors.harvestDate = 'Tanggal panen harus diisi'
    }
    
    if (!formData.amount || formData.amount <= 0) {
      errors.amount = 'Jumlah panen harus diisi dan lebih dari 0'
    }
    
    if (!formData.pricePerKg || formData.pricePerKg <= 0) {
      errors.pricePerKg = 'Harga per kg harus diisi dan lebih dari 0'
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
    setFormErrors({})
    
    try {
      const selectedPlant = plants.find(p => p.id === parseInt(formData.plantId))
      
      const harvestData = {
        plantId: parseInt(formData.plantId),
        plantName: selectedPlant?.name || 'Unknown',
        harvestDate: formData.harvestDate,
        amount: parseFloat(formData.amount),
        quality: formData.quality,
        pricePerKg: parseFloat(formData.pricePerKg),
        totalValue: parseFloat(formData.amount) * parseFloat(formData.pricePerKg),
        notes: formData.notes || ''
      }
      
      if (editingHarvest) {
        // Update existing harvest
        dataManager.updateHarvest(editingHarvest.id, harvestData)
      } else {
        // Add new harvest
        dataManager.addHarvest(harvestData)
      }
      
      // Reset form
      setFormData({
        plantId: '',
        plantName: '',
        harvestDate: '',
        amount: '',
        quality: 'A',
        pricePerKg: '',
        notes: ''
      })
      setFormErrors({})
      setShowAddForm(false)
      setShowEditForm(false)
      setEditingHarvest(null)
      
      // Reload data
      loadData()
      
    } catch (error) {
      console.error('Error saving harvest:', error)
      setFormErrors({ submit: 'Terjadi kesalahan saat menyimpan data' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (harvest) => {
    setEditingHarvest(harvest)
    setFormData({
      plantId: harvest.plantId?.toString() || '',
      plantName: harvest.plantName || '',
      harvestDate: harvest.harvestDate || '',
      amount: harvest.amount?.toString() || '',
      quality: harvest.quality || 'A',
      pricePerKg: harvest.pricePerKg?.toString() || '',
      notes: harvest.notes || ''
    })
    setShowAddForm(true)
    setFormErrors({})
  }

  const handleDelete = (harvestId) => {
    try {
      dataManager.deleteHarvest(harvestId)
      setShowDeleteConfirm(null)
      loadData() // Reload data after delete
    } catch (error) {
      console.error('Error deleting harvest:', error)
    }
  }

  const formatCurrency = (amount) => {
    if (!amount) return 'Rp 0'
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="xl" text="Memuat data panen..." />
      </div>
    )
  }

  const cancelEdit = () => {
    setEditingHarvest(null)
    setFormData({
      plantId: '',
      plantName: '',
      harvestDate: '',
      amount: '',
      quality: 'A',
      pricePerKg: '',
      notes: ''
    })
    setShowAddForm(false)
    setShowEditForm(false)
  }

  const useSensorWeight = () => {
    setFormData({
      ...formData,
      amount: sensorData.weight.toString()
    })
  }

  const getQualityColor = (quality) => {
    switch (quality) {
      case 'A': return 'bg-green-100 text-green-700'
      case 'B+': return 'bg-yellow-100 text-yellow-700'
      case 'B': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-yellow-50 to-amber-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Harvest Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-10 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 12}s`
            }}
          >
            🌾
          </div>
        ))}
        
        {/* Wave Pattern */}
        <div className="absolute inset-0 bg-wave-pattern opacity-5"></div>
      </div>

      {/* Navigation */}
      <Navigation currentPage="panen" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Data Panen</h1>
            <p className="text-gray-600">Catat dan monitor hasil panen Anda</p>
          </div>
          <button 
            onClick={() => {
              if (editingHarvest) {
                cancelEdit()
              } else {
                setShowAddForm(!showAddForm)
              }
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>{editingHarvest ? 'Batal Edit' : 'Catat Panen'}</span>
          </button>
        </div>

        {/* Sensor Panel */}
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 mb-8 hover-lift">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Sensor Timbangan IoT</h2>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${sensorData.isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-600">
                {sensorData.isConnected ? 'Terhubung' : 'Terputus'}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">{sensorData.weight}</div>
              <div className="text-sm text-gray-600">Berat (Kg)</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">{sensorData.lastUpdate}</div>
              <div className="text-sm text-gray-600">Update Terakhir</div>
            </div>
            <div className="text-center">
              <button 
                onClick={useSensorWeight}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Gunakan Data Sensor
              </button>
            </div>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {editingHarvest ? 'Edit Data Panen' : 'Catat Panen Baru'}
            </h2>
            
            {/* Submit Error Message */}
            {formErrors.submit && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {formErrors.submit}
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Tanaman</label>
                <select 
                  name="plantId"
                  value={formData.plantId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                >
                  <option value="">Pilih Tanaman</option>
                  {plants.map(plant => (
                    <option key={plant.id} value={plant.id}>{plant.name}</option>
                  ))}
                </select>
                {formErrors.plantId && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.plantId}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Panen</label>
                <input 
                  type="date" 
                  name="harvestDate"
                  value={formData.harvestDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                />
                {formErrors.harvestDate && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.harvestDate}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Berat (Kg)</label>
                <div className="flex space-x-2">
                  <input 
                    type="number" 
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                    placeholder="0" 
                  />
                  <button 
                    type="button"
                    onClick={useSensorWeight}
                    className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-3 rounded-lg transition-colors"
                    title="Gunakan data sensor"
                  >
                    📡
                  </button>
                </div>
                {formErrors.amount && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.amount}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kualitas</label>
                <select 
                  name="quality"
                  value={formData.quality}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                >
                  <option value="A">Grade A</option>
                  <option value="B+">Grade B+</option>
                  <option value="B">Grade B</option>
                  <option value="C">Grade C</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Harga per Kg</label>
                <input 
                  type="number" 
                  name="pricePerKg"
                  value={formData.pricePerKg}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                  placeholder="0" 
                />
                {formErrors.pricePerKg && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.pricePerKg}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Catatan (Opsional)</label>
                <textarea 
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors" 
                  placeholder="Catatan tambahan..."
                />
              </div>
              <div className="flex items-end">
                <div className="flex space-x-4 w-full">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 relative overflow-hidden group text-white disabled:opacity-50 disabled:!transform-none disabled:hover:!scale-100 ${
                      editingHarvest 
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
                      ) : editingHarvest ? (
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
                    onClick={() => editingHarvest ? cancelEdit() : setShowAddForm(false)}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Harvest Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Riwayat Panen</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanaman</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Berat</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kualitas</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga/Kg</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {harvests.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center">
                      <div className="text-gray-400">
                        <div className="text-6xl mb-4">🌾</div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada data panen</h3>
                        <p className="text-gray-500">Mulai catat hasil panen Anda dengan klik tombol &quot;Catat Panen&quot; di atas</p>
                      </div>
                    </td>
                  </tr>
                ) : harvests.map((harvest) => (
                  <tr key={harvest.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">🌾</span>
                        <span className="text-sm font-medium text-gray-900">{harvest.plantName || 'Tanaman Tidak Diketahui'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(harvest.harvestDate)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{harvest.amount || 0} Kg</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getQualityColor(harvest.quality || 'A')}`}>
                        {harvest.quality || 'A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(harvest.pricePerKg || 0)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                      {formatCurrency(harvest.totalValue || 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(harvest)}
                          className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded text-xs font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(harvest.id)}
                          className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded text-xs font-medium transition-colors"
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
                Apakah Anda yakin ingin menghapus data panen ini? Tindakan ini tidak dapat dibatalkan.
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

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">{harvests.length}</div>
            <div className="text-sm text-gray-600">Total Panen</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {harvests.reduce((sum, harvest) => sum + (harvest.amount || 0), 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Berat (Kg)</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {formatCurrency(harvests.reduce((sum, harvest) => sum + (harvest.totalValue || 0), 0))}
            </div>
            <div className="text-sm text-gray-600">Total Nilai</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">
              {harvests.length > 0 ? formatCurrency(harvests.reduce((sum, harvest) => sum + (harvest.pricePerKg || 0), 0) / harvests.length) : formatCurrency(0)}
            </div>
            <div className="text-sm text-gray-600">Rata-rata Harga/Kg</div>
          </div>
        </div>
      </div>
    </div>
  )
}