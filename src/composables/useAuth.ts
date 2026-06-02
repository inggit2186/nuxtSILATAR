export const useAuth = () => {
  const authStore = useAuthStore()
  const router = useRouter()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const isLoading = computed(() => authStore.loading)

  const isAdmin = computed(() => authStore.isAdmin)
  const isSuperAdmin = computed(() => authStore.isSuperAdmin)
  const isKantor = computed(() => authStore.isKantor)

  const login = async (credentials: { email: string; password: string }) => {
    const result = await authStore.login(credentials)

    if (result.success) {
      // Redirect to intended page or dashboard
      const redirect = router.currentRoute.value.query.redirect as string
      router.push(redirect || '/dashboard')
    }

    return result
  }

  const logout = async () => {
    authStore.logout()
    router.push('/login')
  }

  const checkAuth = async () => {
    return await authStore.checkAuth()
  }

  const hasRole = (roles: string | string[]) => {
    if (!user.value) return false

    const roleArray = Array.isArray(roles) ? roles : [roles]
    const userRole = user.value.role?.toLowerCase() || ''

    return roleArray.some((role) => userRole.includes(role.toLowerCase()))
  }

  const hasPermission = (permission: string) => {
    if (!user.value) return false

    const hakses = user.value.hakses || []
    return hakses.includes(permission.toLowerCase())
  }

  return {
    isAuthenticated,
    user,
    isLoading,
    isAdmin,
    isSuperAdmin,
    isKantor,
    login,
    logout,
    checkAuth,
    hasRole,
    hasPermission,
  }
}