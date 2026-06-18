'use client'

import { Alert, TASK_CONFIG } from '@/types/alert'
import MascotIcon from './MascotIcon'

interface Props {
  alert: Alert
  onEdit: (alert: Alert) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export default function AlertCard({ alert, onEdit, onDelete, onToggle }: Props) {
  const config = TASK_CONFIG[alert.taskType]

  return (
    <div
      className={`rounded-2xl border-2 ${config.border} ${config.bg} p-5 shadow-md hover:shadow-lg transition-shadow ${
        !alert.isActive ? 'opacity-50 grayscale' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0">
          <MascotIcon type={alert.taskType} size={48} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-bold text-lg ${config.color} truncate`}>
              {alert.title}
            </h3>
            <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color} border ${config.border} font-medium shrink-0`}>
              {config.emoji} {config.label}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-2 line-clamp-2">{alert.message}</p>

          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span>📅 {alert.date}</span>
            <span>⏰ {alert.time}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={() => onToggle(alert.id)}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
              alert.isActive
                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
            title={alert.isActive ? 'Disable' : 'Enable'}
          >
            {alert.isActive ? '✓' : '✕'}
          </button>
          <button
            onClick={() => onEdit(alert)}
            className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 flex items-center justify-center text-sm transition-colors"
            title="Edit"
          >
            ✎
          </button>
          <button
            onClick={() => onDelete(alert.id)}
            className="w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center text-sm transition-colors"
            title="Delete"
          >
            🗑
          </button>
        </div>
      </div>
    </div>
  )
}
