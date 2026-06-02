export const useToast = () => {
  const appStore = useAppStore()

  const show = (
    type: 'success' | 'error' | 'warning' | 'info',
    title: string,
    message?: string,
    duration?: number
  ) => {
    return appStore.addToast({ type, title, message, duration })
  }

  const success = (title: string, message?: string) => {
    return show('success', title, message, 3000)
  }

  const error = (title: string, message?: string) => {
    return show('error', title, message, 5000)
  }

  const warning = (title: string, message?: string) => {
    return show('warning', title, message, 4000)
  }

  const info = (title: string, message?: string) => {
    return show('info', title, message, 3000)
  }

  const toast = {
    success,
    error,
    warning,
    info,
    show,
  }

  return {
    show,
    success,
    error,
    warning,
    info,
    toast,
  }
}