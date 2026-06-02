export default defineNuxtRouteMiddleware((to, from) => {
  const token = localStorage.getItem('token')

  if (token) {
    // User is already logged in, redirect to dashboard
    return navigateTo('/dashboard')
  }
})