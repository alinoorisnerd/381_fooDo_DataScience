import {findArea} from '../data/heatmap'
import type {Cuisine} from '../data/heatmap'

export interface PlanValues {
  name: string
  zip: string
  cuisine: Cuisine | ''
}

export type PlanField = keyof PlanValues

export type PlanErrors = Partial<Record<PlanField, string>>

const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]*$/
const ZIP_PATTERN = /^\d{5}$/

export const validate = (values: PlanValues): PlanErrors => {
  const errors: PlanErrors = {}
  const name = values.name.trim()
  const zip = values.zip.trim()

  if (!name) {
    errors.name = 'Tell me your name so I can save your plan.'
  } else if (name.length < 2) {
    errors.name = 'Use at least 2 letters.'
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Use letters only. Spaces, dots, dashes and apostrophes are fine.'
  }

  if (!zip) {
    errors.zip = 'Enter the ZIP code where you want to open.'
  } else if (!ZIP_PATTERN.test(zip)) {
    errors.zip = 'A ZIP code is exactly 5 numbers, like 11201.'
  } else if (!findArea(zip)) {
    errors.zip = 'I do not have data for that ZIP code yet. Pick one from the list below.'
  }

  if (!values.cuisine) {
    errors.cuisine = 'Pick the cuisine you want to serve.'
  }

  return errors
}
