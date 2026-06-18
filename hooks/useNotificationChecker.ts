'use client'

import { useEffect, useRef, useCallback } from 'react'
import { Alert } from '@/types/alert'

interface Props {
  alerts: Alert[]
  onTrigger: (alert: Alert) => void
}

export function useNotificationChecker({ alerts, onTrigger }: Props) {
  const triggeredRef = useRef<Set<string>>(new Set())
  const onTriggerRef = useRef(onTrigger)
  onTriggerRef.current = onTrigger

  const check = useCallback(() => {
    const now = new Date()
    const today = now.toISOString().split('T')[0]
    const currentTime = now.toTimeString().slice(0, 5)

    alerts.forEach(alert => {
      if (!alert.isActive) return
      if (alert.date !== today) return
      if (alert.time !== currentTime) return

      const key = `${alert.id}-${alert.date}-${alert.time}`
      if (triggeredRef.current.has(key)) return

      triggeredRef.current.add(key)
      onTriggerRef.current(alert)

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(`⏰ ${alert.title}`, {
          body: alert.message,
          icon: '/favicon.ico',
        })
      }
    })
  }, [alerts])

  useEffect(() => {
    check()
    const interval = setInterval(check, 30000)
    return () => clearInterval(interval)
  }, [check])

  const requestPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
  }, [])

  return { requestPermission }
}
