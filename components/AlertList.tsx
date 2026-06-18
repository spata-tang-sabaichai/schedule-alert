'use client'

import { Alert } from '@/types/alert'
import AlertCard from './AlertCard'

interface Props {
  alerts: Alert[]
  onEdit: (alert: Alert) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export default function AlertList({ alerts, onEdit, onDelete, onToggle }: Props) {
  if (alerts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-4">📭</div>
        <p className="text-lg font-medium">No alerts yet</p>
        <p className="text-sm">Create your first alert above!</p>
      </div>
    )
  }

  const sorted = [...alerts].sort((a, b) => {
    const da = `${a.date} ${a.time}`
    const db = `${b.date} ${b.time}`
    return da.localeCompare(db)
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {sorted.map(alert => (
        <AlertCard
          key={alert.id}
          alert={alert}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
