import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, verify as verifyApi } from '@/api/auth'
import { setToken, getToken, removeToken } from '@/utils/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(getToken())
  const isLoggedIn = ref(!!token.value)

  const login = async (credentials) => {
    const res = await loginApi(credentials)
    console.log('登录响应:', res)

    token.value = res.token
    user.value = { username: credentials.username }
    isLoggedIn.value = true
    setToken(res.token)
  }

  const logout = () => {
    token.value = null
    user.value = null
    isLoggedIn.value = false
    removeToken()
  }

  const verify = async () => {
    try {
      const res = await verifyApi()
      return res.data.valid
    } catch (error) {
      logout()
      return false
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
    verify
  }
}, {
  persist: true
})
