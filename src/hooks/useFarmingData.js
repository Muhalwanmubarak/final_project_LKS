import { useState, useEffect } from 'react'
import dataManager from '../utils/dataManager'

export const useFarmingData = () => {
  const [data, setData] = useState({
    plants: [],
    harvests: [],
    revenues: [],
    expenses: [],
    reportData: null
  })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadData = async () => {
    setIsLoading(true)
    setError(null)
    
    try {
      const plants = dataManager.getPlants()
      const harvests = dataManager.getHarvests()
      const revenues = dataManager.getRevenues()
      const expenses = dataManager.getExpenses()
      const reportData = dataManager.calculateReportData()

      setData({
        plants,
        harvests,
        revenues,
        expenses,
        reportData
      })
    } catch (err) {
      setError(err.message)
      console.error('Error loading farming data:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()

    // Listen for data changes
    const handleDataChange = () => {
      loadData()
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('farmingDataChanged', handleDataChange)
      
      return () => {
        window.removeEventListener('farmingDataChanged', handleDataChange)
      }
    }
  }, [])

  // Helper function untuk error handling
  const handleOperation = (operation) => {
    try {
      return operation()
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // CRUD operations for plants
  const addPlant = (plantData) => handleOperation(() => dataManager.addPlant(plantData))
  const updatePlant = (id, plantData) => handleOperation(() => dataManager.updatePlant(id, plantData))
  const deletePlant = (id) => handleOperation(() => dataManager.deletePlant(id))

  // CRUD operations for harvests
  const addHarvest = (harvestData) => handleOperation(() => dataManager.addHarvest(harvestData))
  const updateHarvest = (id, harvestData) => handleOperation(() => dataManager.updateHarvest(id, harvestData))
  const deleteHarvest = (id) => handleOperation(() => dataManager.deleteHarvest(id))

  // CRUD operations for revenues
  const addRevenue = (revenueData) => handleOperation(() => dataManager.addRevenue(revenueData))
  const updateRevenue = (id, revenueData) => handleOperation(() => dataManager.updateRevenue(id, revenueData))
  const deleteRevenue = (id) => handleOperation(() => dataManager.deleteRevenue(id))

  // CRUD operations for expenses
  const addExpense = (expenseData) => handleOperation(() => dataManager.addExpense(expenseData))
  const updateExpense = (id, expenseData) => handleOperation(() => dataManager.updateExpense(id, expenseData))
  const deleteExpense = (id) => handleOperation(() => dataManager.deleteExpense(id))

  // Utility functions
  const formatCurrency = (amount) => {
    return dataManager.formatCurrency(amount)
  }

  const formatDate = (date) => {
    return dataManager.formatDate(date)
  }

  return {
    // Data
    ...data,
    isLoading,
    error,
    
    // Plant operations
    addPlant,
    updatePlant,
    deletePlant,
    
    // Harvest operations
    addHarvest,
    updateHarvest,
    deleteHarvest,
    
    // Revenue operations
    addRevenue,
    updateRevenue,
    deleteRevenue,
    
    // Expense operations
    addExpense,
    updateExpense,
    deleteExpense,
    
    // Utilities
    formatCurrency,
    formatDate,
    
    // Manual refresh
    refresh: loadData
  }
}

export default useFarmingData