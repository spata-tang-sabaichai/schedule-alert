'use client'

import { Alert, TASK_CONFIG } from '@/types/alert'
import MascotIcon from './MascotIcon'

interface Props {
  alert: Alert
  onClose: () => void
}

export default function MascotModal({ alert, onClose }: Props) {
  const config = TASK_CONFIG[alert.taskType]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center animate-bounce-in">
        <div className="flex justify-center mb-4">
          <div className={`${config.bg} rounded-full p-4`}>
            <MascotIcon type={alert.taskType} size={80} />
          </div>
        </div>

        <h2 className={`text-2xl font-bold ${config.color} mb-2`}>
          {config.emoji} {alert.title}
        </h2>

        <p className="text-gray-600 mb-4">{alert.message}</p>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-6">
          <span>{alert.date}</span>
          <span>•</span>
          <span>{alert.time}</span>
        </div>

        <button
          onClick={onClose}
          className={`${config.bg} ${config.color} font-semibold px-8 py-3 rounded-2xl hover:opacity-80 transition-opacity`}
        >
          Got it!
        </button>
      </div>
    </div>
  )
}
