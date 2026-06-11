import { useEffect, useRef, useCallback } from 'react'
import * as signalR from '@microsoft/signalr'

export function useSignalR(onMetricUpdated?: (data: any) => void, onAlertTriggered?: (data: any) => void) {
  const connectionRef = useRef<signalR.HubConnection | null>(null)

  const connect = useCallback(async () => {
    const token = localStorage.getItem('accessToken')
    if (!token) return

    const connection = new signalR.HubConnectionBuilder()
      .withUrl('/hubs/monitoring', { accessTokenFactory: () => token })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Warning)
      .build()

    if (onMetricUpdated) connection.on('MetricUpdated', onMetricUpdated)
    if (onAlertTriggered) connection.on('AlertTriggered', onAlertTriggered)

    try {
      await connection.start()
      connectionRef.current = connection
    } catch (e) {
      console.warn('SignalR connection failed', e)
    }
  }, [onMetricUpdated, onAlertTriggered])

  useEffect(() => {
    connect()
    return () => { connectionRef.current?.stop() }
  }, [connect])
}
