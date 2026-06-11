export interface LoginResponse {
  accessToken: string
  refreshToken: string
  expiresAt: string
  username: string
  email: string
  roles: string[]
}

export interface User {
  id: string
  username: string
  email: string
  isActive: boolean
  roles: string[]
  createdAt: string
}

export interface Server {
  id: string
  name: string
  host: string
  port: number
  description?: string
  environment?: string
  tags?: string
  isActive: boolean
  status: 'Online' | 'Offline' | 'Degraded'
  lastCheckedAt?: string
  createdAt: string
}

export interface ServerDetail extends Server {
  latestCpuUsage?: number
  latestMemoryUsage?: number
  latestDiskUsage?: number
  latestResponseTime?: number
  totalAlerts: number
  unacknowledgedAlerts: number
}

export interface Metric {
  id: string
  serverId: string
  cpuUsagePercent: number
  memoryUsagePercent: number
  diskUsagePercent: number
  responseTimeMs: number
  status: string
  networkInMbps?: number
  networkOutMbps?: number
  collectedAt: string
}

export interface Alert {
  id: string
  serverId: string
  serverName: string
  title: string
  message: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  metricValue: number
  thresholdValue: number
  isAcknowledged: boolean
  acknowledgedAt?: string
  triggeredAt: string
}

export interface Report {
  id: string
  serverId: string
  serverName: string
  title: string
  fromDate: string
  toDate: string
  status: 'Pending' | 'Processing' | 'Completed' | 'Failed'
  errorMessage?: string
  completedAt?: string
  createdAt: string
}

export interface PaginatedResult<T> {
  items: T[]
  totalCount: number
  pageNumber: number
  pageSize: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}
