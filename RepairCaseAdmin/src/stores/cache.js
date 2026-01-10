import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMachineModels } from '@/api/machine-models'
import { getProductBrands } from '@/api/product-brands'
import { getDefectCategories } from '@/api/defect-categories'

export const useCacheStore = defineStore('cache', () => {
  const machineModels = ref([])
  const productBrands = ref([])
  const defectCategories = ref([])

  const loadMachineModels = async () => {
    if (machineModels.value.length > 0) return
    const res = await getMachineModels()
    machineModels.value = res.data
  }

  const loadProductBrands = async () => {
    if (productBrands.value.length > 0) return
    const res = await getProductBrands()
    productBrands.value = res.data
  }

  const loadDefectCategories = async () => {
    if (defectCategories.value.length > 0) return
    const res = await getDefectCategories()
    defectCategories.value = res.data
  }

  const clearCache = () => {
    machineModels.value = []
    productBrands.value = []
    defectCategories.value = []
  }

  return {
    machineModels,
    productBrands,
    defectCategories,
    loadMachineModels,
    loadProductBrands,
    loadDefectCategories,
    clearCache
  }
})
