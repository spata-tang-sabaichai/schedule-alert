'use client'

import { useState, useEffect, useCallback } from 'react'
import { Alert } from '@/types/alert'

const STORAGE_KEY = 'schedule-alerts'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9)
}

function loadAlerts(): Alert[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveAlerts(alerts: Alert[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts))
}

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setAlerts(loadAlerts())
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) saveAlerts(alerts)
  }, [alerts, mounted])

  const addAlert = useCallback((data: Omit<Alert, 'id' | 'isActive'>) => {
    const newAlert: Alert = { ...data, id: generateId(), isActive: true }
    setAlerts(prev => [...prev, newAlert])
  }, [])

  const updateAlert = useCallback((id: string, data: Partial<Alert>) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, ...data } : a)))
  }, [])

  const deleteAlert = useCallback((id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id))
  }, [])

  const toggleActive = useCallback((id: string) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, isActive: !a.isActive } : a)))
  }, [])

  return { alerts, mounted, addAlert, updateAlert, deleteAlert, toggleActive }
}
