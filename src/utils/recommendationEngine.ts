import type { AssessmentAnswers, Exercise, Routine } from '../types'
import { exercises as allExercises } from '../data/exercises'
import { routineRules } from '../data/routineRules'

const SAFETY_SYMPTOMS = new Set([
  'sharp-pain',
  'numbness',
  'tingling',
  'swelling',
  'post-trauma',
])

const TIME_LIMITS: Record<number, number> = {
  5: 2,
  10: 3,
  15: 4,
  20: 99,
}

function resolveIds(ids: string[], pool: Exercise[], safetyMode: boolean): Exercise[] {
  return ids
    .map(id => pool.find(e => e.id === id))
    .filter((e): e is Exercise => e !== undefined)
    .filter(e => !safetyMode || e.isGentle)
}

function filterByEquipment(exercises: Exercise[], available: string[]): Exercise[] {
  const availableSet = new Set(available)
  return exercises.filter(e =>
    e.equipment.length === 0 ||
    e.equipment.some(eq => eq === 'none' || availableSet.has(eq))
  )
}

export function generateRoutine(answers: AssessmentAnswers): Routine {
  const isSafetyMode =
    answers.painLevel >= 7 ||
    answers.symptoms.some(s => SAFETY_SYMPTOMS.has(s))

  const rule = routineRules.find(r => r.problemArea === answers.problemArea)

  if (!rule) {
    return {
      warmup: [],
      main: [],
      activation: [],
      cooldown: [],
      isSafetyMode,
    }
  }

  const mainLimit = TIME_LIMITS[answers.availableTime] ?? 3

  let warmup = resolveIds(rule.exerciseIds.warmup, allExercises, isSafetyMode)
  let main = resolveIds(rule.exerciseIds.main, allExercises, isSafetyMode)
  let activation = resolveIds(rule.exerciseIds.activation, allExercises, isSafetyMode)
  let cooldown = resolveIds(rule.exerciseIds.cooldown, allExercises, isSafetyMode)

  // Equipment filter — only applies if user explicitly selected equipment other than none
  const hasEquipmentChoices = answers.equipment.length > 0 && !answers.equipment.includes('none')
  if (hasEquipmentChoices) {
    const available = ['none', ...answers.equipment]
    warmup = filterByEquipment(warmup, available)
    main = filterByEquipment(main, available)
    activation = filterByEquipment(activation, available)
    cooldown = filterByEquipment(cooldown, available)
  }

  // Time-budget trim on the main section
  main = main.slice(0, mainLimit)

  return { warmup, main, activation, cooldown, isSafetyMode }
}
