import type { ApiResponse } from '~/types'

export const useApi = () => {
  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  const getHeaders = () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const token = localStorage.getItem('token')
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  const handleError = (error: any): ApiResponse => {
    console.error('API Error:', error)

    if (error.response?.status === 401) {
      authStore.logout()
      navigateTo('/login')
      return {
        success: false,
        message: 'Sesi telah berakhir. Silakan login kembali.',
      }
    }

    return {
      success: false,
      message: error.data?.message || error.message || 'Terjadi kesalahan',
      errors: error.data?.errors,
    }
  }

  const get = async <T = any>(
    url: string,
    params?: Record<string, any>
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'GET',
          headers: getHeaders(),
          params,
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  const post = async <T = any>(
    url: string,
    body?: any
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'POST',
          headers: getHeaders(),
          body,
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  const put = async <T = any>(
    url: string,
    body?: any
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'PUT',
          headers: getHeaders(),
          body,
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  const patch = async <T = any>(
    url: string,
    body?: any
  ): Promise<ApiResponse<T>> => {
    try {
      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'PATCH',
          headers: getHeaders(),
          body,
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  const del = async <T = any>(url: string): Promise<ApiResponse<T>> => {
    try {
      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'DELETE',
          headers: getHeaders(),
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  const upload = async <T = any>(
    url: string,
    formData: FormData
  ): Promise<ApiResponse<T>> => {
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      }

      const response = await $fetch<ApiResponse<T>>(
        `${config.public.apiBaseUrl}${url}`,
        {
          method: 'POST',
          headers,
          body: formData,
        }
      )
      return response
    } catch (error) {
      return handleError(error)
    }
  }

  return {
    get,
    post,
    put,
    patch,
    delete: del,
    upload,
  }
}