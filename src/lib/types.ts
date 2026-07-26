import type { ComponentType } from 'react'

export type IconType = ComponentType<{ className?: string }>

export type ToolCategory = 'pdf' | 'image' | 'qr' | 'utility' | 'dev'

export interface ToolDef {
  id: string
  slug: string
  name: string
  short: string
  description: string
  category: ToolCategory
  sub?: string
  icon: IconType
  accept?: string[] // file extensions / mime hints
  multiple?: boolean
  popular?: boolean
  isNew?: boolean
  offline?: boolean
  keywords?: string[]
  whatItDoes?: string
  howToUse?: string[]
  tips?: string[]
  faq?: { q: string; a: string }[]
}



