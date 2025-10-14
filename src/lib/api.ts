import axios from './axios'
import type { Item } from '@/types'

// Item API functions
export const itemsApi = {
  // Get all items with optional query params
  getAll: (params?: {
    search?: string
    category?: string
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
    page?: number
    limit?: number
  }) => {
    const queryParams = new URLSearchParams(
      params as Record<string, string>
    ).toString()
    return axios.get(`/items${queryParams ? `?${queryParams}` : ''}`).then((res) => res.data)
  },

  // Get single item by ID
  getById: (id: string) => axios.get(`/items/${id}`).then((res) => res.data),

  // Create new item
  create: (data: Partial<Item>) => axios.post('/items', data).then((res) => res.data),

  // Update item
  update: (id: string, data: Partial<Item>) =>
    axios.patch(`/items/${id}`, data).then((res) => res.data),

  // Delete item
  delete: (id: string) => axios.delete(`/items/${id}`).then((res) => res.data),

  // Adjust quantity
  adjustQuantity: (id: string, delta: number, notes?: string) =>
    axios.post(`/items/${id}/adjust`, { delta, notes }).then((res) => res.data),

  // Get audit logs
  getAuditLogs: (id: string) => axios.get(`/items/${id}/audit`).then((res) => res.data),
}

// Categories API functions
export const categoriesApi = {
  getAll: () => axios.get('/categories').then((res) => res.data),
}
