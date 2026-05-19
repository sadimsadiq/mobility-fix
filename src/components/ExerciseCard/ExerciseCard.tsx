import { useState } from 'react'
import type { Exercise } from '../../types'
import DifficultyBadge from '../shared/DifficultyBadge'
import ExerciseVisual from './ExerciseVisual'
import styles from './ExerciseCard.module.css'

interface ExerciseCardProps {
  exercise: Exercise
  index?: number
}

const AREA_LABELS: Record<string, string> = {
  hips: 'Hips',
  'lower-back': 'Lower Back',
  shoulders: 'Shoulders',
  ankles: 'Ankles',
  hamstrings: 'Hamstrings',
  knees: 'Knees',
  neck: 'Neck',
  'full-body': 'Full Body',
}

function formatDuration(exercise: Exercise): string {
  if (exercise.durationSeconds) {
    const secs = exercise.durationSeconds
    return secs >= 60 ? `${secs / 60} min` : `${secs}s`
  }
  if (exercise.sets && exercise.reps) return `${exercise.sets} × ${exercise.reps} reps`
  if (exercise.sets) return `${exercise.sets} sets`
  return ''
}

export default function ExerciseCard({ exercise, index }: ExerciseCardProps) {
  const [expanded, setExpanded] = useState(false)
  const hasVideo = exercise.visual?.visualType === 'video' && (exercise.visual.videoEmbedUrl || exercise.visual.videoUrl)

  return (
    <div className={styles.card}>
      {/* ---- Visual Guide — always visible ---- */}
      <ExerciseVisual
        visual={exercise.visual}
        exerciseName={exercise.name}
        targetArea={exercise.targetArea}
      />

      {/* ---- Header ---- */}
      <div className={styles.header}>
        {index !== undefined && (
          <span className={styles.index}>{index + 1}</span>
        )}
        <div className={styles.meta}>
          <div className={styles.titleRow}>
            <h3 className={styles.name}>{exercise.name}</h3>
            <div className={styles.badges}>
              {exercise.isGentle && (
                <span className={styles.gentleBadge}>Gentle</span>
              )}
              {hasVideo && (
                <span className={styles.videoBadge}>
                  <svg viewBox="0 0 16 16" fill="currentColor" width="10" height="10" aria-hidden="true">
                    <path d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1zm4 0v6h8V1H4zm8 8H4v6h8V9zM1 1v2h2V1H1zm2 3H1v2h2V4zM1 7v2h2V7H1zm2 3H1v2h2v-2zm-2 3v2h2v-2H1zM15 1h-2v2h2V1zm-2 3v2h2V4h-2zm2 3h-2v2h2V7zm-2 3v2h2v-2h-2zm2 3h-2v2h2v-2z"/>
                  </svg>
                  Video
                </span>
              )}
            </div>
          </div>
          <div className={styles.tags}>
            <span className={styles.area}>{AREA_LABELS[exercise.targetArea]}</span>
            <span className={styles.sep}>·</span>
            <DifficultyBadge difficulty={exercise.difficulty} />
            {formatDuration(exercise) && (
              <>
                <span className={styles.sep}>·</span>
                <span className={styles.duration}>{formatDuration(exercise)}</span>
              </>
            )}
          </div>
        </div>
        <button
          className={styles.expandBtn}
          onClick={() => setExpanded(e => !e)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse instructions' : 'Show instructions'}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            width="14"
            height="14"
            className={`${styles.chevron} ${expanded ? styles.chevronUp : ''}`}
            aria-hidden="true"
          >
            <path d="M3 6l5 5 5-5" />
          </svg>
        </button>
      </div>

      {/* ---- Expanded body ---- */}
      {expanded && (
        <div className={styles.body}>
          <section className={styles.section}>
            <h4 className={styles.sectionTitle}>Step-by-Step Instructions</h4>
            <ol className={styles.list}>
              {exercise.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>

          {exercise.commonMistakes.length > 0 && (
            <section className={styles.section}>
              <h4 className={`${styles.sectionTitle} ${styles.warningTitle}`}>Common Mistakes</h4>
              <ul className={styles.list}>
                {exercise.commonMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </section>
          )}

          {exercise.whenToStop.length > 0 && (
            <section className={`${styles.section} ${styles.stopSection}`}>
              <h4 className={`${styles.sectionTitle} ${styles.dangerTitle}`}>
                <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true" style={{ display: 'inline', marginRight: 5 }}>
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                  <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z"/>
                </svg>
                When to Stop
              </h4>
              <ul className={styles.list}>
                {exercise.whenToStop.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </section>
          )}

          {exercise.equipment.filter(e => e !== 'none').length > 0 && (
            <div className={styles.equipment}>
              <span className={styles.equipLabel}>Equipment:</span>
              {exercise.equipment.filter(e => e !== 'none').map(eq => (
                <span key={eq} className={styles.equipTag}>{eq.replace(/-/g, ' ')}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
