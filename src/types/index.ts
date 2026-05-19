export type BodyArea =
  | 'hips'
  | 'lower-back'
  | 'shoulders'
  | 'ankles'
  | 'hamstrings'
  | 'knees'
  | 'neck'
  | 'full-body'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type Equipment =
  | 'none'
  | 'resistance-band'
  | 'foam-roller'
  | 'lacrosse-ball'
  | 'yoga-mat'
  | 'wall'
  | 'chair'
  | 'doorway'

export type Goal =
  | 'reduce-pain'
  | 'improve-flexibility'
  | 'improve-squat'
  | 'improve-posture'
  | 'warm-up'
  | 'recovery'

export type AvailableTime = 5 | 10 | 15 | 20

export type AppView = 'landing' | 'assessment' | 'routine-result' | 'exercise-library' | 'saved-routines'

export type SymptomFlag =
  | 'sharp-pain'
  | 'numbness'
  | 'tingling'
  | 'swelling'
  | 'post-trauma'
  | 'none'

export type WhenItOccurs =
  | 'training'
  | 'post-training'
  | 'sitting'
  | 'running'
  | 'squatting'
  | 'sleeping'
  | 'daily'

export type VisualType = 'image' | 'video' | 'gif' | 'placeholder'

export interface ExerciseVisual {
  visualType: VisualType
  imageUrl?: string
  videoUrl?: string
  videoEmbedUrl?: string
  altText?: string
}

export interface Exercise {
  id: string
  name: string
  targetArea: BodyArea
  sets?: number
  reps?: number
  durationSeconds?: number
  difficulty: Difficulty
  instructions: string[]
  commonMistakes: string[]
  whenToStop: string[]
  equipment: Equipment[]
  tags: string[]
  isGentle: boolean
  visual?: ExerciseVisual
}

export interface AssessmentAnswers {
  problemArea: BodyArea
  painLevel: number
  whenItOccurs: WhenItOccurs
  symptoms: SymptomFlag[]
  goal: Goal
  availableTime: AvailableTime
  equipment: Equipment[]
}

export interface Routine {
  warmup: Exercise[]
  main: Exercise[]
  activation: Exercise[]
  cooldown: Exercise[]
  isSafetyMode: boolean
}

export interface ReminderSettings {
  enabled: boolean
  time: string // "HH:MM"
}

export interface SavedRoutine {
  id: string
  name: string
  date: string
  assessment: AssessmentAnswers
  routine: Routine
  totalMinutes: number
  reminder?: ReminderSettings
}

export interface RoutineRule {
  problemArea: BodyArea
  exerciseIds: {
    warmup: string[]
    main: string[]
    activation: string[]
    cooldown: string[]
  }
}
