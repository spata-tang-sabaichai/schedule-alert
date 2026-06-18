'use client'

import { TaskType } from '@/types/alert'

interface Props {
  type: TaskType
  size?: number
}

export default function MascotIcon({ type, size = 64 }: Props) {
  const svgContent: Record<TaskType, string> = {
    work: `
      <rect x="14" y="10" width="36" height="30" rx="4" fill="#3B82F6"/>
      <rect x="18" y="14" width="28" height="8" rx="2" fill="#93C5FD"/>
      <rect x="24" y="26" width="16" height="4" rx="2" fill="#DBEAFE"/>
      <circle cx="26" cy="20" r="1.5" fill="white"/>
      <circle cx="34" cy="20" r="1.5" fill="white"/>
      <path d="M26 24 Q30 27 34 24" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    `,
    study: `
      <rect x="12" y="14" width="36" height="28" rx="3" fill="#EAB308"/>
      <rect x="14" y="16" width="32" height="24" rx="2" fill="#FEF9C3"/>
      <line x1="18" y1="22" x2="42" y2="22" stroke="#CA8A04" stroke-width="1.5"/>
      <line x1="18" y1="27" x2="38" y2="27" stroke="#CA8A04" stroke-width="1.5"/>
      <line x1="18" y1="32" x2="34" y2="32" stroke="#CA8A04" stroke-width="1.5"/>
      <circle cx="36" cy="18" r="2" fill="#F59E0B"/>
    `,
    exercise: `
      <circle cx="30" cy="18" r="8" fill="#22C55E"/>
      <circle cx="28" cy="16" r="1.5" fill="white"/>
      <circle cx="33" cy="16" r="1.5" fill="white"/>
      <path d="M27 20 Q30 23 33 20" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <line x1="22" y1="28" x2="16" y2="36" stroke="#22C55E" stroke-width="3" stroke-linecap="round"/>
      <line x1="38" y1="28" x2="44" y2="36" stroke="#22C55E" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="26" x2="24" y2="38" stroke="#22C55E" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="26" x2="36" y2="38" stroke="#22C55E" stroke-width="3" stroke-linecap="round"/>
    `,
    water: `
      <path d="M30 10 Q20 25 20 32 Q20 40 30 42 Q40 40 40 32 Q40 25 30 10Z" fill="#06B6D4"/>
      <ellipse cx="30" cy="34" rx="8" ry="4" fill="#22D3EE"/>
      <circle cx="26" cy="28" r="2" fill="white" opacity="0.6"/>
      <path d="M25 22 Q30 26 35 22" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/>
    `,
    rest: `
      <circle cx="30" cy="26" r="14" fill="#A855F7"/>
      <path d="M22 26 Q22 22 26 22" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="26" cy="24" r="1.5" fill="white"/>
      <circle cx="34" cy="24" r="1.5" fill="white"/>
      <path d="M27 29 Q30 31 33 29" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      <text x="38" y="16" font-size="10" fill="#7C3AED">Z</text>
      <text x="42" y="12" font-size="8" fill="#A855F7">z</text>
      <text x="44" y="8" font-size="6" fill="#C084FC">z</text>
    `,
    other: `
      <polygon points="30,8 33,20 46,20 36,28 39,40 30,32 21,40 24,28 14,20 27,20" fill="#F97316"/>
      <circle cx="26" cy="22" r="1.5" fill="white"/>
      <circle cx="34" cy="22" r="1.5" fill="white"/>
      <path d="M27 26 Q30 29 33 26" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    `,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 60 50" xmlns="http://www.w3.org/2000/svg">
      <g dangerouslySetInnerHTML={{ __html: svgContent[type] }} />
    </svg>
  )
}
