const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? '' // Будет использовать proxy из next.config.js
  : 'https://university-schedule-bot.vercel.app'

class ApiClient {
  private baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`
    const token = localStorage.getItem('token')
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    if (token && !token.includes('mock')) {
      headers['Authorization'] = `Bearer ${token}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      // Для моковых токенов не проверяем 401
      if (token && token.includes('mock')) {
        // Пропускаем проверку для моковых токенов
      } else if (response.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('mockUser')
        window.location.href = '/'
        throw new Error('Unauthorized')
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  async get(endpoint: string) {
    return this.request(endpoint)
  }

  async post(endpoint: string, data?: any) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }
}

export default new ApiClient(API_BASE_URL)