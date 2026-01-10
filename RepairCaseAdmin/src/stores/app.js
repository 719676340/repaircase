import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const globalLoading = ref(false)

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const setGlobalLoading = (loading) => {
    globalLoading.value = loading
  }

  return {
    sidebarCollapsed,
    globalLoading,
    toggleSidebar,
    setGlobalLoading
  }
}, {
  persist: true
})
