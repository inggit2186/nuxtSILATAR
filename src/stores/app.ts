import { defineStore } from 'pinia'

interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
}

interface AppState {
  sidebarOpen: boolean
  loading: boolean
  toasts: Toast[]
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    sidebarOpen: true,
    loading: false,
    toasts: [],
  }),

  actions: {
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },

    setSidebar(open: boolean) {
      this.sidebarOpen = open
    },

    setLoading(loading: boolean) {
      this.loading = loading
    },

    addToast(toast: Omit<Toast, 'id'>) {
      const id = Date.now().toString()
      this.toasts.push({ ...toast, id })

      const duration = toast.duration || 3000
      setTimeout(() => {
        this.removeToast(id)
      }, duration)

      return id
    },

    removeToast(id: string) {
      const index = this.toasts.findIndex((t) => t.id === id)
      if (index > -1) {
        this.toasts.splice(index, 1)
      }
    },

    success(title: string, message?: string) {
      return this.addToast({ type: 'success', title, message })
    },

    error(title: string, message?: string) {
      return this.addToast({ type: 'error', title, message })
    },

    warning(title: string, message?: string) {
      return this.addToast({ type: 'warning', title, message })
    },

    info(title: string, message?: string) {
      return this.addToast({ type: 'info', title, message })
    },
  },
})