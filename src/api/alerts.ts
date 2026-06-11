import api from './axios'
import type { Alert, PaginatedResult } from '../types'

export const getAlerts = (page = 1, isAcknowledged?: boolean) =>
  api.get<PaginatedResult<Alert>>('/alerts', { params: { pageNumber: page, pageSize: 20, isAcknowledged } }).then(r => r.data)

export const acknowledgeAlert = (id: string) =>
  api.patch(`/alerts/${id}/acknowledge`)
