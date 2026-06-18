export type TaskType = 'work' | 'study' | 'exercise' | 'water' | 'rest' | 'other'

export interface Alert {
  id: string
  title: string
  taskType: TaskType
  date: string
  time: string
  message: string
  isActive: boolean
}

export const TASK_CONFIG: Record<TaskType, { emoji: string; label: string; color: string; bg: string; border: string }> = {
  work:    { emoji: '💼', label: 'Work',    color: 'text-blue-600',   bg: 'bg-blue-100',   border: 'border-blue-300' },
  study:   { emoji: '📚', label: 'Study',   color: 'text-yellow-600', bg: 'bg-yellow-100', border: 'border-yellow-300' },
  exercise:{ emoji: '🏃', label: 'Exercise', color: 'text-green-600', bg: 'bg-green-100',  border: 'border-green-300' },
  water:   { emoji: '💧', label: 'Water',   color: 'text-cyan-600',   bg: 'bg-cyan-100',   border: 'border-cyan-300' },
  rest:    { emoji: '😴', label: 'Rest',    color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-300' },
  other:   { emoji: '⭐', label: 'Other',   color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-300' },
}
