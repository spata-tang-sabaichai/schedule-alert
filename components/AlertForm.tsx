'use client'

import { useState, useEffect } from 'react'
import { Alert, TaskType, TASK_CONFIG } from '@/types/alert'

interface Props {
  onSubmit: (data: Omit<Alert, 'id' | 'isActive'>) => void
  editingAlert: Alert | null
  onCancel: () => void
}

const TASK_TYPES: TaskType[] = ['work', 'study', 'exercise', 'water', 'rest', 'other']

export default function AlertForm({ onSubmit, editingAlert, onCancel }: Props) {
  const [title, setTitle] = useState('')
  const [taskType, setTaskType] = useState<TaskType>('work')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (editingAlert) {
      setTitle(editingAlert.title)
      setTaskType(editingAlert.taskType)
      setDate(editingAlert.date)
      setTime(editingAlert.time)
      setMessage(editingAlert.message)
    } else {
      setTitle('')
      setTaskType('work')
      const today = new Date().toISOString().split('T')[0]
      setDate(today)
      setTime('')
      setMessage('')
    }
  }, [editingAlert])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !date || !time) return
    onSubmit({ title: title.trim(), taskType, date, time, message: message.trim() })
    setTitle('')
    setTaskType('work')
    setMessage('')
    setTime('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/50">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {editingAlert ? '✏️ Edit Alert' : '➕ New Alert'}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. Team standup meeting"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Task Type</label>
          <div className="grid grid-cols-3 gap-2">
            {TASK_TYPES.map(type => {
              const cfg = TASK_CONFIG[type]
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTaskType(type)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                    taskType === type
                      ? `${cfg.border} ${cfg.bg} ${cfg.color}`
                      : 'border-gray-100 bg-gray-50 text-gray-400 hover:bg-gray-100'
                  }`}
                >
                  <span>{cfg.emoji}</span>
                  <span className="hidden sm:inline">{cfg.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Time</label>
          <input
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-600 mb-1">Message</label>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Optional reminder message..."
            rows={2}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-2.5 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all shadow-md"
        >
          {editingAlert ? 'Update Alert' : 'Create Alert'}
        </button>
        {editingAlert && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-500 font-medium hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
