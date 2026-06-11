import api from './axios'
import type { Report, PaginatedResult } from '../types'

export const getReports = (page = 1) =>
  api.get<PaginatedResult<Report>>('/reports', { params: { pageNumber: page, pageSize: 10 } }).then(r => r.data)

export const generateReport = (serverId: string, title: string, fromDate: string, toDate: string) =>
  api.post('/reports', { serverId, title, fromDate, toDate }).then(r => r.data)
