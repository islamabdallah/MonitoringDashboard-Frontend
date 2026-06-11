import api from './axios'
import type { Metric, PaginatedResult } from '../types'

export interface LatestMetric {
  serverId: string
  serverName: string
  cpuUsagePercent: number
  memoryUsagePercent: number
  diskUsagePercent: number
  responseTimeMs: number
  status: string
  collectedAt: string
}

export const getLatestMetrics = () =>
  api.get<LatestMetric[]>('/metrics/latest').then(r => r.data)

export const getMetricsByServer = (serverId: string, page = 1) =>
  api.get<PaginatedResult<Metric>>(`/metrics/server/${serverId}`, { params: { pageNumber: page, pageSize: 50 } }).then(r => r.data)
