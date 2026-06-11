import api from './axios'
import type { Server, ServerDetail, PaginatedResult } from '../types'

export const getServers = (page = 1, pageSize = 20, search?: string) =>
  api.get<PaginatedResult<Server>>('/servers', { params: { pageNumber: page, pageSize, searchTerm: search } }).then(r => r.data)

export const getServer = (id: string) =>
  api.get<ServerDetail>(`/servers/${id}`).then(r => r.data)

export const createServer = (data: { name: string; host: string; port: number; description?: string; environment?: string }) =>
  api.post<string>('/servers', data).then(r => r.data)

export const deleteServer = (id: string) =>
  api.delete(`/servers/${id}`)
