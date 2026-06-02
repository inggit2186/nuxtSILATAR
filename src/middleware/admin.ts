export default defineNuxtRouteMiddleware((to, from) => {
  const token = localStorage.getItem('token')
  const userData = localStorage.getItem('user')

  if (!token || !userData) {
    return navigateTo({
      path: '/login',
      query: { redirect: to.fullPath },
    })
  }

  const user = JSON.parse(userData)

  // Check for admin roles
  const role = (user.role || '').toLowerCase().trim()
  const hakses = Array.isArray(user.hakses)
    ? user.hakses.map((h: string) => h.toLowerCase().trim())
    : []
  const allowedRoles = ['admin', 'petugas', 'kepala', 'kasubbag', 'kasi']

  if (hakses.includes('admin') || allowedRoles.includes(role)) {
    return // Allow access
  }

  // Redirect to home with error
  return navigateTo('/')
})