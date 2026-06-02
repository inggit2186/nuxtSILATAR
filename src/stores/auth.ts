import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  nip?: string
  role?: string
  dept?: {
    id: number
    nama: string
    kategori?: string
  }
  hakses?: string[]
  avatar?: string
  sppt?: {
    tahun: number
    status: string
  }
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
  }),

  getters: {
    isAdmin: (state) => {
      if (!state.user) return false
      const role = state.user.role?.toLowerCase() || ''
      const allowedRoles = ['admin', 'petugas', 'kepala', 'kasubbag', 'kasi']
      return allowedRoles.includes(role) || state.user.hakses?.includes('admin')
    },
    isSuperAdmin: (state) => {
      return state.user?.hakses?.includes('superadmin') || false
    },
    isKantor: (state) => {
      return state.user?.dept?.kategori === 'kantor'
    },
    currentUser: (state) => state.user,
  },

  actions: {
    async login(credentials: { email: string; password: string }) {
      this.loading = true
      try {
        const config = useRuntimeConfig()
        const response = await $fetch<{
          success: boolean
          data?: User
          token?: string
          message?: string
        }>(`${config.public.apiBaseUrl}/login`, {
          method: 'POST',
          body: credentials,
        })

        if (response.success && response.data) {
          this.user = response.data
          this.token = response.token || localStorage.getItem('token')
          this.isAuthenticated = true

          // Save to localStorage
          localStorage.setItem('user', JSON.stringify(response.data))
          if (response.token) {
            localStorage.setItem('token', response.token)
          }

          return { success: true, data: response.data }
        }

        return { success: false, message: response.message || 'Login failed' }
      } catch (error: any) {
        return {
          success: false,
          message: error.data?.message || 'Terjadi kesalahan saat login',
        }
      } finally {
        this.loading = false
      }
    },

    async checkAuth() {
      this.loading = true
      try {
        const token = localStorage.getItem('token')
        const userData = localStorage.getItem('user')

        if (!token || !userData) {
          this.logout()
          return { authenticated: false }
        }

        this.user = JSON.parse(userData)
        this.token = token
        this.isAuthenticated = true

        // Verify token with backend
        const config = useRuntimeConfig()
        const response = await $fetch<{
          success: boolean
          data?: User
          message?: string
        }>(`${config.public.apiBaseUrl}/cekAuth`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: {
            source: 'Nuxt3',
            version: '2.0.0',
          },
        })

        if (response.success && response.data) {
          this.user = response.data
          localStorage.setItem('user', JSON.stringify(response.data))
        }

        return { authenticated: true, data: this.user }
      } catch (error) {
        this.logout()
        return { authenticated: false }
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.isAuthenticated = false
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    },

    setUser(user: User) {
      this.user = user
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(user))
    },

    updateUser(updates: Partial<User>) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
        localStorage.setItem('user', JSON.stringify(this.user))
      }
    },
  },
})