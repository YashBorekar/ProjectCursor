import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for admin auth
client.interceptors.request.use((config) => {
  const adminPassword = localStorage.getItem('adminPassword')
  if (adminPassword) {
    const token = btoa(`admin:${adminPassword}`)
    config.headers.Authorization = `Basic ${token}`
  }
  return config
})

export default client

