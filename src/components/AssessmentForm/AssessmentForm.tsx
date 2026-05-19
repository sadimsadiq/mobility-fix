import { useState } from 'react'
import type { AssessmentAnswers, BodyArea, Equipment, Goal, AvailableTime, WhenItOccurs, SymptomFlag } from '../../types'
import ProgressBar from '../shared/ProgressBar'
import SafetyNotice from '../SafetyNotice/SafetyNotice'
import styles from './AssessmentForm.module.css'

interface AssessmentFormProps {
  onComplete: (answers: AssessmentAnswers) => void
  onCancel: () => void
}

const TOTAL_STEPS = 6

const BODY_AREAS: { value: BodyArea; label: string; icon: string; desc: string }[] = [
  { value: 'hips', label: 'Hips', icon: '🦵', desc: 'Hip flexors, glutes, deep hip rotators' },
  { value: 'lower-back', label: 'Lower Back', icon: '🔙', desc: 'Lumbar spine, erectors, SI joint' },
  { value: 'shoulders', label: 'Shoulders', icon: '💪', desc: 'Rotator cuff, shoulder blades, thoracic' },
  { value: 'ankles', label: 'Ankles', icon: '🦶', desc: 'Dorsiflexion, calf, Achilles' },
  { value: 'hamstrings', label: 'Hamstrings', icon: '🏃', desc: 'Posterior thigh, hip extension' },
  { value: 'knees', label: 'Knees', icon: '🦴', desc: 'Patella, quad, IT band' },
  { value: 'neck', label: 'Neck', icon: '🧘', desc: 'Cervical spine, upper traps' },
  { value: 'full-body', label: 'Full Body', icon: '🏋️', desc: 'General mobility and movement flow' },
]

const WHEN_OPTIONS: { value: WhenItOccurs; label: string }[] = [
  { value: 'training', label: 'During training / sport' },
  { value: 'post-training', label: 'After training' },
  { value: 'sitting', label: 'After prolonged sitting' },
  { value: 'running', label: 'When running' },
  { value: 'squatting', label: 'When squatting' },
  { value: 'sleeping', label: 'After sleeping' },
  { value: 'daily', label: 'Throughout the day' },
]

const SYMPTOM_OPTIONS: { value: SymptomFlag; label: string; warning?: boolean }[] = [
  { value: 'none', label: 'None of the above — general tightness / discomfort' },
  { value: 'sharp-pain', label: 'Sharp, stabbing pain', warning: true },
  { value: 'numbness', label: 'Numbness', warning: true },
  { value: 'tingling', label: 'Tingling or pins & needles', warning: true },
  { value: 'swelling', label: 'Swelling or bruising', warning: true },
  { value: 'post-trauma', label: 'Pain following an injury or trauma', warning: true },
]

const GOAL_OPTIONS: { value: Goal; label: string; desc: string }[] = [
  { value: 'reduce-pain', label: 'Reduce Pain', desc: 'Lower discomfort and move without restriction' },
  { value: 'improve-flexibility', label: 'Improve Flexibility', desc: 'Increase range of motion in the area' },
  { value: 'improve-squat', label: 'Improve Squat', desc: 'Fix depth, stance, or mobility limitations' },
  { value: 'improve-posture', label: 'Improve Posture', desc: 'Address alignment and postural issues' },
  { value: 'warm-up', label: 'Warm Up', desc: 'Pre-training mobility preparation' },
  { value: 'recovery', label: 'Recovery', desc: 'Post-training soreness relief and restoration' },
]

const TIME_OPTIONS: { value: AvailableTime; label: string; desc: string }[] = [
  { value: 5, label: '5 minutes', desc: 'Quick fix — targeted and essential only' },
  { value: 10, label: '10 minutes', desc: 'Short session — focused mobility work' },
  { value: 15, label: '15 minutes', desc: 'Standard session — warm-up + main + cooldown' },
  { value: 20, label: '20+ minutes', desc: 'Full session — complete routine' },
]

const EQUIPMENT_OPTIONS: { value: Equipment; label: string }[] = [
  { value: 'none', label: 'No equipment' },
  { value: 'foam-roller', label: 'Foam roller' },
  { value: 'resistance-band', label: 'Resistance band' },
  { value: 'lacrosse-ball', label: 'Lacrosse ball' },
  { value: 'yoga-mat', label: 'Yoga mat' },
]

const defaultAnswers: Partial<AssessmentAnswers> = {
  symptoms: [],
  equipment: ['none'],
}

export default function AssessmentForm({ onComplete, onCancel }: AssessmentFormProps) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>(defaultAnswers)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const painLevel = answers.painLevel ?? 5
  const hasSafetySymptom = answers.symptoms?.some(s =>
    ['sharp-pain', 'numbness', 'tingling', 'swelling', 'post-trauma'].includes(s)
  )

  function goNext() {
    setDirection('forward')
    setStep(s => s + 1)
  }

  function goBack() {
    if (step === 1) { onCancel(); return }
    setDirection('back')
    setStep(s => s - 1)
  }

  function handleComplete() {
    if (isStepValid()) {
      onComplete(answers as AssessmentAnswers)
    }
  }

  function isStepValid(): boolean {
    switch (step) {
      case 1: return !!answers.problemArea
      case 2: return answers.painLevel !== undefined
      case 3: return (answers.symptoms?.length ?? 0) > 0
      case 4: return !!answers.whenItOccurs
      case 5: return !!answers.goal
      case 6: return !!answers.availableTime && (answers.equipment?.length ?? 0) > 0
      default: return false
    }
  }

  function toggleSymptom(value: SymptomFlag) {
    setAnswers(prev => {
      const current = prev.symptoms ?? []
      if (value === 'none') return { ...prev, symptoms: ['none'] }
      const withoutNone = current.filter(s => s !== 'none')
      if (withoutNone.includes(value)) {
        const next = withoutNone.filter(s => s !== value)
        return { ...prev, symptoms: next.length === 0 ? [] : next }
      }
      return { ...prev, symptoms: [...withoutNone, value] }
    })
  }

  function toggleEquipment(value: Equipment) {
    setAnswers(prev => {
      const current = prev.equipment ?? []
      if (value === 'none') return { ...prev, equipment: ['none'] }
      const withoutNone = current.filter(e => e !== 'none')
      if (withoutNone.includes(value)) {
        const next = withoutNone.filter(e => e !== value)
        return { ...prev, equipment: next.length === 0 ? ['none'] : next }
      }
      return { ...prev, equipment: [...withoutNone, value] }
    })
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <ProgressBar current={step} total={TOTAL_STEPS} />

        <div className={`${styles.stepContent} ${styles[direction]}`} key={step}>
          {step === 1 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>Where's your main problem area?</h2>
              <p className={styles.stepSub}>Select the body area giving you the most trouble.</p>
              <div className={styles.areaGrid}>
                {BODY_AREAS.map(area => (
                  <button
                    key={area.value}
                    className={`${styles.areaCard} ${answers.problemArea === area.value ? styles.selected : ''}`}
                    onClick={() => setAnswers(p => ({ ...p, problemArea: area.value }))}
                  >
                    <span className={styles.areaIcon}>{area.icon}</span>
                    <span className={styles.areaLabel}>{area.label}</span>
                    <span className={styles.areaDesc}>{area.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>How would you rate your pain level?</h2>
              <p className={styles.stepSub}>1 = No pain, just tightness. 10 = Severe pain affecting daily activities.</p>
              <div className={styles.painDisplay}>
                <span className={styles.painNumber}>{painLevel}</span>
                <span className={styles.painLabel}>{getPainLabel(painLevel)}</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={painLevel}
                className={styles.slider}
                onChange={e => setAnswers(p => ({ ...p, painLevel: Number(e.target.value) }))}
              />
              <div className={styles.sliderLabels}>
                <span>1 — Minimal</span>
                <span>10 — Severe</span>
              </div>
              {painLevel >= 7 && (
                <div className={styles.painWarning}>
                  High pain level detected. Your routine will use gentle movements only.
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>Any specific symptoms?</h2>
              <p className={styles.stepSub}>Select all that apply. This helps us keep your routine safe.</p>
              <div className={styles.optionList}>
                {SYMPTOM_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    className={`${styles.optionBtn} ${answers.symptoms?.includes(opt.value) ? styles.selected : ''} ${opt.warning ? styles.warningOpt : ''}`}
                    onClick={() => toggleSymptom(opt.value)}
                  >
                    {opt.warning && <span className={styles.warnIcon}>⚠</span>}
                    {opt.label}
                    {answers.symptoms?.includes(opt.value) && <span className={styles.check}>✓</span>}
                  </button>
                ))}
              </div>
              {hasSafetySymptom && (
                <div className={styles.symptomNotice}>
                  We'll customize your routine to be gentle. Please consult a professional if symptoms persist.
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>When does it bother you most?</h2>
              <p className={styles.stepSub}>This helps us understand the context and tailor your routine.</p>
              <div className={styles.optionList}>
                {WHEN_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    className={`${styles.optionBtn} ${answers.whenItOccurs === opt.value ? styles.selected : ''}`}
                    onClick={() => setAnswers(p => ({ ...p, whenItOccurs: opt.value }))}
                  >
                    {opt.label}
                    {answers.whenItOccurs === opt.value && <span className={styles.check}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>What's your main goal?</h2>
              <p className={styles.stepSub}>We'll weight your routine toward this outcome.</p>
              <div className={styles.goalGrid}>
                {GOAL_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    className={`${styles.goalCard} ${answers.goal === opt.value ? styles.selected : ''}`}
                    onClick={() => setAnswers(p => ({ ...p, goal: opt.value }))}
                  >
                    <span className={styles.goalLabel}>{opt.label}</span>
                    <span className={styles.goalDesc}>{opt.desc}</span>
                    {answers.goal === opt.value && <span className={styles.goalCheck}>✓</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className={styles.step}>
              <h2 className={styles.stepTitle}>Time & Equipment</h2>
              <p className={styles.stepSub}>How long do you have, and what equipment is available?</p>

              <div className={styles.subSection}>
                <h3 className={styles.subLabel}>Available Time</h3>
                <div className={styles.timeGrid}>
                  {TIME_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      className={`${styles.timeCard} ${answers.availableTime === opt.value ? styles.selected : ''}`}
                      onClick={() => setAnswers(p => ({ ...p, availableTime: opt.value }))}
                    >
                      <span className={styles.timeValue}>{opt.label}</span>
                      <span className={styles.timeDesc}>{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.subSection}>
                <h3 className={styles.subLabel}>Equipment Available</h3>
                <div className={styles.equipGrid}>
                  {EQUIPMENT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      className={`${styles.equipBtn} ${answers.equipment?.includes(opt.value) ? styles.selected : ''}`}
                      onClick={() => toggleEquipment(opt.value)}
                    >
                      {opt.label}
                      {answers.equipment?.includes(opt.value) && <span className={styles.check}>✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          <button className={styles.backBtn} onClick={goBack}>
            ← {step === 1 ? 'Cancel' : 'Back'}
          </button>

          {step < TOTAL_STEPS ? (
            <button
              className={`${styles.nextBtn} ${!isStepValid() ? styles.disabled : ''}`}
              onClick={goNext}
              disabled={!isStepValid()}
            >
              Continue →
            </button>
          ) : (
            <button
              className={`${styles.nextBtn} ${!isStepValid() ? styles.disabled : ''}`}
              onClick={handleComplete}
              disabled={!isStepValid()}
            >
              Get My Routine →
            </button>
          )}
        </div>

        <div className={styles.footer}>
          <SafetyNotice compact />
        </div>
      </div>
    </main>
  )
}

function getPainLabel(level: number): string {
  if (level <= 2) return 'Minimal — slight tightness'
  if (level <= 4) return 'Mild — noticeable discomfort'
  if (level <= 6) return 'Moderate — affects movement'
  if (level <= 8) return 'High — significantly limiting'
  return 'Severe — please see a professional'
}
