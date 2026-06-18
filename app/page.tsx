'use client'

import { useState } from 'react'
import { Alert } from '@/types/alert'
import { useAlerts } from '@/hooks/useAlerts'
import { useNotificationChecker } from '@/hooks/useNotificationChecker'
import AlertForm from '@/components/AlertForm'
import AlertList from '@/components/AlertList'
import MascotModal from '@/components/MascotModal'

export default function Home() {
  const { alerts, mounted, addAlert, updateAlert, deleteAlert, toggleActive } = useAlerts()
  const [editingAlert, setEditingAlert] = useState<Alert | null>(null)
  const [activeModal, setActiveModal] = useState<Alert | null>(null)

  const { requestPermission } = useNotificationChecker({
    alerts,
    onTrigger: (alert) => setActiveModal(alert),
  })

  const handleSubmit = (data: Omit<Alert, 'id' | 'isActive'>) => {
    if (editingAlert) {
      updateAlert(editingAlert.id, data)
      setEditingAlert(null)
    } else {
      addAlert(data)
      requestPermission()
    }
  }

  const handleEdit = (alert: Alert) => setEditingAlert(alert)
  const handleCancel = () => setEditingAlert(null)

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-400 animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
            Schedule Alert
          </h1>
          <p className="text-gray-500 text-sm">Never miss a task again. Set alerts and stay on track!</p>
        </header>

        <div className="mb-8">
          <AlertForm
            onSubmit={handleSubmit}
            editingAlert={editingAlert}
            onCancel={handleCancel}
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Your Alerts ({alerts.length})
          </h2>
          <AlertList
            alerts={alerts}
            onEdit={handleEdit}
            onDelete={deleteAlert}
            onToggle={toggleActive}
          />
        </div>
      </div>

      {activeModal && (
        <MascotModal
          alert={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  )
}
