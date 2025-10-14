import axios from './axios'
import type { Item } from '@/types'


export const itemsApi = {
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

   getById: (id: string) => axios.get(`/items/${id}`).then((res) => res.data),

  create: (data: Partial<Item>) => axios.post('/items', data).then((res) => res.data),
  update: (id: string, data: Partial<Item>) =>
    axios.patch(`/items/${id}`, data).then((res) => res.data),

  delete: (id: string) => axios.delete(`/items/${id}`).then((res) => res.data),

  adjustQuantity: (id: string, delta: number, notes?: string) =>
    axios.post(`/items/${id}/adjust`, { delta, notes }).then((res) => res.data),
  getAuditLogs: (id: string) => axios.get(`/items/${id}/audit`).then((res) => res.data),
}
export const categoriesApi = {
  getAll: () => axios.get('/categories').then((res) => res.data),
}
