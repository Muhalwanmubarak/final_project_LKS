// Data Manager untuk mengelola data aplikasi secara terpusat
class DataManager {
  constructor() {
    this.initializeData()
  }

  // Inisialisasi data default
  initializeData() {
    // Check if we're in browser environment
    if (typeof window === 'undefined') {
      return // Skip initialization on server-side
    }
    
    if (!localStorage.getItem('farmingData')) {
      const defaultData = {
        plants: [
          {
            id: 1,
            name: 'Padi IR64',
            variety: 'IR64',
            plantedDate: '2024-01-15',
            plantedAmount: 850,
            expectedHarvest: '2024-04-15',
            status: 'growing',
            location: 'Lahan A',
            cost: 2500000,
            createdAt: new Date('2024-01-15').toISOString()
          },
          {
            id: 2,
            name: 'Jagung Hibrida',
            variety: 'Hibrida',
            plantedDate: '2024-02-01',
            plantedAmount: 600,
            expectedHarvest: '2024-05-01',
            status: 'growing',
            location: 'Lahan B',
            cost: 1800000,
            createdAt: new Date('2024-02-01').toISOString()
          }
        ],
        harvests: [
          {
            id: 1,
            plantId: 1,
            plantName: 'Padi IR64',
            harvestDate: '2024-01-15',
            amount: 1250,
            quality: 'A',
            pricePerKg: 8000,
            totalValue: 10000000,
            notes: 'Panen perdana tahun ini',
            createdAt: new Date('2024-01-15').toISOString()
          },
          {
            id: 2,
            plantId: 2,
            plantName: 'Jagung Hibrida',
            harvestDate: '2024-03-01',
            amount: 950,
            quality: 'B+',
            pricePerKg: 6000,
            totalValue: 5700000,
            notes: 'Kualitas baik',
            createdAt: new Date('2024-03-01').toISOString()
          }
        ],
        revenues: [
          {
            id: 1,
            date: '2024-01-15',
            source: 'Penjualan Padi IR64',
            amount: 10000000,
            category: 'harvest_sale',
            harvestId: 1,
            description: 'Penjualan hasil panen padi IR64',
            createdAt: new Date('2024-01-15').toISOString()
          },
          {
            id: 2,
            date: '2024-03-01',
            source: 'Penjualan Jagung Hibrida',
            amount: 5700000,
            category: 'harvest_sale',
            harvestId: 2,
            description: 'Penjualan hasil panen jagung hibrida',
            createdAt: new Date('2024-03-01').toISOString()
          },
          {
            id: 3,
            date: '2024-04-01',
            source: 'Subsidi Pemerintah',
            amount: 2000000,
            category: 'subsidy',
            description: 'Bantuan subsidi dari pemerintah',
            createdAt: new Date('2024-04-01').toISOString()
          },
          {
            id: 4,
            date: '2024-05-15',
            source: 'Penjualan Sayuran',
            amount: 3500000,
            category: 'harvest_sale',
            description: 'Penjualan hasil sayuran organik',
            createdAt: new Date('2024-05-15').toISOString()
          },
          {
            id: 5,
            date: '2024-06-10',
            source: 'Kontrak Kerjasama',
            amount: 8000000,
            category: 'contract',
            description: 'Kontrak supply ke supermarket',
            createdAt: new Date('2024-06-10').toISOString()
          },
          {
            id: 6,
            date: '2024-07-20',
            source: 'Penjualan Buah',
            amount: 4200000,
            category: 'harvest_sale',
            description: 'Penjualan buah musiman',
            createdAt: new Date('2024-07-20').toISOString()
          },
          {
            id: 7,
            date: '2024-08-05',
            source: 'Bantuan Koperasi',
            amount: 1500000,
            category: 'subsidy',
            description: 'Bantuan dari koperasi tani',
            createdAt: new Date('2024-08-05').toISOString()
          },
          {
            id: 8,
            date: '2024-09-12',
            source: 'Penjualan Padi Musim 2',
            amount: 12000000,
            category: 'harvest_sale',
            description: 'Penjualan padi musim kedua',
            createdAt: new Date('2024-09-12').toISOString()
          },
          {
            id: 9,
            date: '2024-10-25',
            source: 'Jasa Konsultasi',
            amount: 2500000,
            category: 'service',
            description: 'Jasa konsultasi pertanian',
            createdAt: new Date('2024-10-25').toISOString()
          },
          {
            id: 10,
            date: '2024-11-08',
            source: 'Penjualan Jagung Musim 2',
            amount: 6800000,
            category: 'harvest_sale',
            description: 'Penjualan jagung musim kedua',
            createdAt: new Date('2024-11-08').toISOString()
          },
          {
            id: 11,
            date: '2024-12-15',
            source: 'Bonus Akhir Tahun',
            amount: 3000000,
            category: 'bonus',
            description: 'Bonus kinerja akhir tahun',
            createdAt: new Date('2024-12-15').toISOString()
          }
        ],
        expenses: [
          {
            id: 1,
            date: '2024-01-10',
            category: 'seeds',
            description: 'Pembelian bibit padi IR64',
            amount: 2500000,
            plantId: 1,
            createdAt: new Date('2024-01-10').toISOString()
          },
          {
            id: 2,
            date: '2024-02-01',
            category: 'seeds',
            description: 'Pembelian bibit jagung hibrida',
            amount: 1800000,
            plantId: 2,
            createdAt: new Date('2024-02-01').toISOString()
          },
          {
            id: 3,
            date: '2024-01-25',
            category: 'fertilizer',
            description: 'Pembelian pupuk organik',
            amount: 1500000,
            createdAt: new Date('2024-01-25').toISOString()
          },
          {
            id: 4,
            date: '2024-02-15',
            category: 'maintenance',
            description: 'Perawatan alat pertanian',
            amount: 800000,
            createdAt: new Date('2024-02-15').toISOString()
          },
          {
            id: 5,
            date: '2024-03-10',
            category: 'fertilizer',
            description: 'Pupuk NPK untuk jagung',
            amount: 1200000,
            createdAt: new Date('2024-03-10').toISOString()
          },
          {
            id: 6,
            date: '2024-04-05',
            category: 'pesticide',
            description: 'Pestisida organik',
            amount: 900000,
            createdAt: new Date('2024-04-05').toISOString()
          },
          {
            id: 7,
            date: '2024-05-20',
            category: 'labor',
            description: 'Upah tenaga kerja panen',
            amount: 2500000,
            createdAt: new Date('2024-05-20').toISOString()
          },
          {
            id: 8,
            date: '2024-06-15',
            category: 'equipment',
            description: 'Sewa traktor',
            amount: 1800000,
            createdAt: new Date('2024-06-15').toISOString()
          },
          {
            id: 9,
            date: '2024-07-08',
            category: 'irrigation',
            description: 'Biaya irigasi',
            amount: 1100000,
            createdAt: new Date('2024-07-08').toISOString()
          },
          {
            id: 10,
            date: '2024-08-12',
            category: 'seeds',
            description: 'Bibit untuk musim kedua',
            amount: 3200000,
            createdAt: new Date('2024-08-12').toISOString()
          },
          {
            id: 11,
            date: '2024-09-05',
            category: 'fertilizer',
            description: 'Pupuk organik musim 2',
            amount: 1600000,
            createdAt: new Date('2024-09-05').toISOString()
          },
          {
            id: 12,
            date: '2024-10-18',
            category: 'maintenance',
            description: 'Perbaikan sistem irigasi',
            amount: 2200000,
            createdAt: new Date('2024-10-18').toISOString()
          },
          {
            id: 13,
            date: '2024-11-22',
            category: 'labor',
            description: 'Upah panen musim kedua',
            amount: 2800000,
            createdAt: new Date('2024-11-22').toISOString()
          },
          {
            id: 14,
            date: '2024-12-10',
            category: 'equipment',
            description: 'Pembelian alat baru',
            amount: 4500000,
            createdAt: new Date('2024-12-10').toISOString()
          }
        ]
      }
      
      localStorage.setItem('farmingData', JSON.stringify(defaultData))
    }
  }

  // Get all data
  getAllData() {
    if (typeof window === 'undefined') {
      return null // Return null on server-side
    }
    const data = localStorage.getItem('farmingData')
    return data ? JSON.parse(data) : null
  }

  // Save all data
  saveAllData(data) {
    if (typeof window === 'undefined') {
      return // Skip save on server-side
    }
    localStorage.setItem('farmingData', JSON.stringify(data))
    this.notifyDataChange()
  }

  // Plants CRUD operations
  getPlants() {
    const data = this.getAllData()
    return data ? data.plants : []
  }

  addPlant(plant) {
    const data = this.getAllData()
    const newPlant = {
      ...plant,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    data.plants.push(newPlant)
    
    // Add expense for plant cost
    if (plant.cost && plant.cost > 0) {
      const expense = {
        id: Date.now() + 1,
        date: plant.plantedDate,
        category: 'seeds',
        description: `Pembelian bibit ${plant.name}`,
        amount: plant.cost,
        plantId: newPlant.id,
        createdAt: new Date().toISOString()
      }
      data.expenses.push(expense)
    }
    
    this.saveAllData(data)
    return newPlant
  }

  updatePlant(id, updatedPlant) {
    const data = this.getAllData()
    const index = data.plants.findIndex(plant => plant.id === id)
    if (index !== -1) {
      data.plants[index] = { ...data.plants[index], ...updatedPlant }
      this.saveAllData(data)
      return data.plants[index]
    }
    return null
  }

  deletePlant(id) {
    const data = this.getAllData()
    data.plants = data.plants.filter(plant => plant.id !== id)
    // Also remove related harvests and revenues
    data.harvests = data.harvests.filter(harvest => harvest.plantId !== id)
    data.revenues = data.revenues.filter(revenue => revenue.plantId !== id)
    data.expenses = data.expenses.filter(expense => expense.plantId !== id)
    this.saveAllData(data)
  }

  // Harvests CRUD operations
  getHarvests() {
    const data = this.getAllData()
    return data ? data.harvests : []
  }

  addHarvest(harvest) {
    const data = this.getAllData()
    const newHarvest = {
      ...harvest,
      id: Date.now(),
      totalValue: harvest.amount * harvest.pricePerKg,
      createdAt: new Date().toISOString()
    }
    data.harvests.push(newHarvest)
    
    // Automatically add revenue from harvest
    const revenue = {
      id: Date.now() + 1,
      date: harvest.harvestDate,
      source: `Penjualan ${harvest.plantName}`,
      amount: newHarvest.totalValue,
      category: 'harvest_sale',
      harvestId: newHarvest.id,
      description: `Penjualan hasil panen ${harvest.plantName}`,
      createdAt: new Date().toISOString()
    }
    data.revenues.push(revenue)
    
    this.saveAllData(data)
    return newHarvest
  }

  updateHarvest(id, updatedHarvest) {
    const data = this.getAllData()
    const index = data.harvests.findIndex(harvest => harvest.id === id)
    if (index !== -1) {
      const oldHarvest = data.harvests[index]
      const newTotalValue = updatedHarvest.amount * updatedHarvest.pricePerKg
      data.harvests[index] = { 
        ...oldHarvest, 
        ...updatedHarvest, 
        totalValue: newTotalValue 
      }
      
      // Update related revenue
      const revenueIndex = data.revenues.findIndex(revenue => revenue.harvestId === id)
      if (revenueIndex !== -1) {
        data.revenues[revenueIndex].amount = newTotalValue
        data.revenues[revenueIndex].date = updatedHarvest.harvestDate
        data.revenues[revenueIndex].source = `Penjualan ${updatedHarvest.plantName}`
      }
      
      this.saveAllData(data)
      return data.harvests[index]
    }
    return null
  }

  deleteHarvest(id) {
    const data = this.getAllData()
    data.harvests = data.harvests.filter(harvest => harvest.id !== id)
    // Remove related revenue
    data.revenues = data.revenues.filter(revenue => revenue.harvestId !== id)
    this.saveAllData(data)
  }

  // Revenues CRUD operations
  getRevenues() {
    const data = this.getAllData()
    return data ? data.revenues : []
  }

  addRevenue(revenue) {
    const data = this.getAllData()
    const newRevenue = {
      ...revenue,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    data.revenues.push(newRevenue)
    this.saveAllData(data)
    return newRevenue
  }

  updateRevenue(id, updatedRevenue) {
    const data = this.getAllData()
    const index = data.revenues.findIndex(revenue => revenue.id === id)
    if (index !== -1) {
      data.revenues[index] = { ...data.revenues[index], ...updatedRevenue }
      this.saveAllData(data)
      return data.revenues[index]
    }
    return null
  }

  deleteRevenue(id) {
    const data = this.getAllData()
    data.revenues = data.revenues.filter(revenue => revenue.id !== id)
    this.saveAllData(data)
  }

  // Expenses CRUD operations
  getExpenses() {
    const data = this.getAllData()
    return data ? data.expenses : []
  }

  addExpense(expense) {
    const data = this.getAllData()
    const newExpense = {
      ...expense,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }
    data.expenses.push(newExpense)
    this.saveAllData(data)
    return newExpense
  }

  updateExpense(id, updatedExpense) {
    const data = this.getAllData()
    const index = data.expenses.findIndex(expense => expense.id === id)
    if (index !== -1) {
      data.expenses[index] = { ...data.expenses[index], ...updatedExpense }
      this.saveAllData(data)
      return data.expenses[index]
    }
    return null
  }

  deleteExpense(id) {
    const data = this.getAllData()
    data.expenses = data.expenses.filter(expense => expense.id !== id)
    this.saveAllData(data)
  }

  // Report calculations
  calculateReportData() {
    const data = this.getAllData()
    if (!data) return null

    const plants = data.plants || []
    const harvests = data.harvests || []
    const revenues = data.revenues || []
    const expenses = data.expenses || []

    // Calculate totals
    const totalPlants = plants.length
    const totalHarvest = harvests.reduce((sum, harvest) => sum + harvest.amount, 0)
    const totalRevenue = revenues.reduce((sum, revenue) => sum + revenue.amount, 0)
    const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0)
    const netProfit = totalRevenue - totalExpense
    const efficiency = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100) : 0

    // Calculate monthly data for the last 6 months
    const monthlyData = this.calculateMonthlyData(revenues, expenses)

    // Calculate crop performance
    const cropPerformance = this.calculateCropPerformance(plants, harvests, revenues, expenses)

    return {
      totalPlants,
      totalHarvest,
      totalRevenue,
      totalExpense,
      netProfit,
      efficiency: Math.round(efficiency * 10) / 10,
      monthlyData,
      cropPerformance
    }
  }

  calculateMonthlyData(revenues, expenses) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
    const currentYear = new Date().getFullYear()
    
    return months.map(month => {
      const monthIndex = months.indexOf(month)
      const monthRevenues = revenues.filter(revenue => {
        const date = new Date(revenue.date)
        return date.getMonth() === monthIndex && date.getFullYear() === currentYear
      })
      const monthExpenses = expenses.filter(expense => {
        const date = new Date(expense.date)
        return date.getMonth() === monthIndex && date.getFullYear() === currentYear
      })
      
      const revenue = monthRevenues.reduce((sum, r) => sum + r.amount, 0)
      const expense = monthExpenses.reduce((sum, e) => sum + e.amount, 0)
      const profit = revenue - expense
      
      return { month, revenue, expense, profit }
    })
  }

  calculateCropPerformance(plants, harvests, revenues, expenses) {
    const cropMap = new Map()
    
    plants.forEach(plant => {
      if (!cropMap.has(plant.name)) {
        cropMap.set(plant.name, {
          crop: plant.name,
          planted: 0,
          harvested: 0,
          revenue: 0,
          expense: 0,
          efficiency: 0
        })
      }
      cropMap.get(plant.name).planted += plant.plantedAmount || 0
    })
    
    harvests.forEach(harvest => {
      if (cropMap.has(harvest.plantName)) {
        const crop = cropMap.get(harvest.plantName)
        crop.harvested += harvest.amount
        crop.revenue += harvest.totalValue
      }
    })
    
    expenses.forEach(expense => {
      if (expense.plantId) {
        const plant = plants.find(p => p.id === expense.plantId)
        if (plant && cropMap.has(plant.name)) {
          cropMap.get(plant.name).expense += expense.amount
        }
      }
    })
    
    // Calculate efficiency for each crop
    cropMap.forEach((crop, name) => {
      if (crop.revenue > 0) {
        crop.efficiency = Math.round(((crop.revenue - crop.expense) / crop.revenue) * 100)
      }
    })
    
    return Array.from(cropMap.values())
  }

  // Data change notification system
  notifyDataChange() {
    // Dispatch custom event for data changes
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('farmingDataChanged', {
        detail: { timestamp: new Date().toISOString() }
      }))
    }
  }

  // Utility methods
  formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  formatDate(date) {
    return new Date(date).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
}

// Create singleton instance
const dataManager = new DataManager()

export default dataManager