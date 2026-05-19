import { useState } from 'react'
import type { Routine, AssessmentAnswers, SavedRoutine, BodyArea } from '../../types'
import ExerciseCard from '../ExerciseCard/ExerciseCard'
import SafetyNotice from '../SafetyNotice/SafetyNotice'
import styles from './RoutineResult.module.css'

interface RoutineResultProps {
  routine: Routine
  assessment: AssessmentAnswers
  onSave: (saved: SavedRoutine) => void
  onRestart: () => void
  isSaved: boolean
}

const AREA_LABELS: Record<BodyArea, string> = {
  hips: 'Hips',
  'lower-back': 'Lower Back',
  shoulders: 'Shoulders',
  ankles: 'Ankles',
  hamstrings: 'Hamstrings',
  knees: 'Knees',
  neck: 'Neck',
  'full-body': 'Full Body',
}

function totalTime(routine: Routine): number {
  const all = [...routine.warmup, ...routine.main, ...routine.activation, ...routine.cooldown]
  return all.reduce((acc, ex) => {
    if (ex.durationSeconds) return acc + (ex.sets ?? 1) * ex.durationSeconds + 15
    if (ex.sets && ex.reps) return acc + ex.sets * ex.reps * 3 + ex.sets * 15
    return acc + 60
  }, 0)
}

function autoName(assessment: AssessmentAnswers): string {
  const labels: Record<BodyArea, string> = {
    hips: 'Hip Mobility',
    'lower-back': 'Lower Back',
    shoulders: 'Shoulder',
    ankles: 'Ankle Mobility',
    hamstrings: 'Hamstring',
    knees: 'Knee Health',
    neck: 'Neck Relief',
    'full-body': 'Full Body',
  }
  const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${labels[assessment.problemArea]} — ${date}`
}

export default function RoutineResult({
  routine,
  assessment,
  onSave,
  onRestart,
  isSaved,
}: RoutineResultProps) {
  const [showNamePrompt, setShowNamePrompt] = useState(false)
  const [routineName, setRoutineName] = useState('')
  const estimatedMinutes = Math.ceil(totalTime(routine) / 60)

  function openNamePrompt() {
    setRoutineName(autoName(assessment))
    setShowNamePrompt(true)
  }

  function confirmSave() {
    const saved: SavedRoutine = {
      id: crypto.randomUUID(),
      name: routineName.trim() || autoName(assessment),
      date: new Date().toISOString(),
      assessment,
      routine,
      totalMinutes: estimatedMinutes,
    }
    onSave(saved)
    setShowNamePrompt(false)
  }

  function handlePrint() {
    window.print()
  }

  // Determine what the save button area shows
  function renderSaveArea(inFooter = false) {
    if (isSaved) {
      return (
        <button className={`${styles.saveBtn} ${styles.saved}`} disabled>
          ✓ {inFooter ? 'Routine Saved' : 'Saved'}
        </button>
      )
    }
    if (showNamePrompt) {
      return (
        <div className={styles.namePrompt}>
          <input
            type="text"
            value={routineName}
            onChange={e => setRoutineName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') confirmSave(); if (e.key === 'Escape') setShowNamePrompt(false) }}
            className={styles.nameInput}
            placeholder="Routine name…"
            maxLength={60}
            autoFocus
            aria-label="Routine name"
          />
          <button className={styles.saveBtn} onClick={confirmSave}>Save</button>
          <button className={styles.cancelNameBtn} onClick={() => setShowNamePrompt(false)}>Cancel</button>
        </div>
      )
    }
    return (
      <button className={styles.saveBtn} onClick={openNamePrompt}>
        + {inFooter ? 'Save This Routine' : 'Save Routine'}
      </button>
    )
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.pill}>Your Personalized Routine</div>
            <h1 className={styles.title}>
              {AREA_LABELS[assessment.problemArea]} Mobility Routine
            </h1>
            <div className={styles.meta}>
              <span className={styles.metaItem}>
                <span className={styles.metaIcon}>⏱</span>
                ~{estimatedMinutes} minutes
              </span>
              <span className={styles.metaItem}>
                <span className={styles.metaIcon}>🎯</span>
                {assessment.goal.replace(/-/g, ' ')}
              </span>
              {routine.isSafetyMode && (
                <span className={`${styles.metaItem} ${styles.metaSafe}`}>
                  <span className={styles.metaIcon}>🛡</span>
                  Gentle mode
                </span>
              )}
            </div>
          </div>
          <div className={styles.headerActions} role="group" aria-label="Routine actions">
            {renderSaveArea()}
            <button className={`${styles.printBtn} no-print`} onClick={handlePrint}>
              Print
            </button>
            <button className={styles.restartBtn} onClick={onRestart}>
              New Assessment
            </button>
          </div>
        </div>

        {routine.isSafetyMode && <SafetyNotice />}

        {/* Warm-up */}
        {routine.warmup.length > 0 && (
          <RoutineSection
            title="Warm-Up"
            subtitle="Prepare your body for movement"
            icon="🔥"
            accentColor="var(--warning)"
            exercises={routine.warmup}
          />
        )}

        {/* Main Drills */}
        {routine.main.length > 0 && (
          <RoutineSection
            title="Main Mobility Drills"
            subtitle="Core exercises for your target area"
            icon="💪"
            accentColor="var(--accent)"
            exercises={routine.main}
          />
        )}

        {/* Activation */}
        {routine.activation.length > 0 && (
          <RoutineSection
            title="Strength & Activation"
            subtitle="Wake up the muscles that support the area"
            icon="⚡"
            accentColor="var(--success)"
            exercises={routine.activation}
          />
        )}

        {/* Cooldown */}
        {routine.cooldown.length > 0 && (
          <RoutineSection
            title="Cooldown & Breathing"
            subtitle="Settle the nervous system and lock in range"
            icon="🌊"
            accentColor="#a78bfa"
            exercises={routine.cooldown}
          />
        )}

        {/* Footer */}
        <div className={styles.footerNote}>
          <p>This app is for general mobility guidance and education only — not medical diagnosis or treatment.</p>
          <div className={styles.footerActions}>
            {renderSaveArea(true)}
            <button className={styles.restartBtn} onClick={onRestart}>
              Start New Assessment
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

interface RoutineSectionProps {
  title: string
  subtitle: string
  icon: string
  accentColor: string
  exercises: Routine['warmup']
}

function RoutineSection({ title, subtitle, icon, accentColor, exercises }: RoutineSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon} style={{ color: accentColor }}>{icon}</span>
        <div>
          <h2 className={styles.sectionTitle}>{title}</h2>
          <p className={styles.sectionSub}>{subtitle}</p>
        </div>
        <span className={styles.sectionCount}>{exercises.length} exercise{exercises.length !== 1 ? 's' : ''}</span>
      </div>
      <div className={styles.exerciseList}>
        {exercises.map((ex, i) => (
          <ExerciseCard key={ex.id} exercise={ex} index={i} />
        ))}
      </div>
    </section>
  )
}
