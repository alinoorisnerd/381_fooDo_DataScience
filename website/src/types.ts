import type {Cuisine} from './data/heatmap'

export interface NewPlan {
  name: string
  zip: string
  cuisine: Cuisine
}

export interface Plan extends NewPlan {
  id: string
  savedAt: string
}

export type Screen = 'welcome' | 'form' | 'results'
