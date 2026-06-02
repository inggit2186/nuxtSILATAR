export default defineNuxtRouteMiddleware((to, from) => {
  // Check if user is authenticated
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('user')

  if (!token || !user) {
    return navigateTo({
      path: '/login',
      query: { redirect: to.fullPath },
    })
  }

  // Optionally verify with backend
  // This can be done async without blocking navigation
  // const authStore = useAuthStore()
  // authStore.checkAuth()
})