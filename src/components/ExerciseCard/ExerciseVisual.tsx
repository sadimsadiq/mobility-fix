import { useState } from 'react'
import type { ExerciseVisual as ExerciseVisualType, BodyArea } from '../../types'
import styles from './ExerciseVisual.module.css'

interface ExerciseVisualProps {
  visual?: ExerciseVisualType
  exerciseName: string
  targetArea: BodyArea
}

// ---- Area config for placeholder styling ----
const AREA_CONFIG: Record<BodyArea, { label: string; color: string; bg: string }> = {
  hips:         { label: 'Hips',        color: '#f97316', bg: 'rgba(249,115,22,0.08)' },
  'lower-back': { label: 'Lower Back',  color: '#3b82f6', bg: 'rgba(59,130,246,0.08)' },
  shoulders:    { label: 'Shoulders',   color: '#a855f7', bg: 'rgba(168,85,247,0.08)' },
  ankles:       { label: 'Ankles',      color: '#2ed573', bg: 'rgba(46,213,115,0.08)' },
  hamstrings:   { label: 'Hamstrings',  color: '#eab308', bg: 'rgba(234,179,8,0.08)'  },
  knees:        { label: 'Knees',       color: '#14b8a6', bg: 'rgba(20,184,166,0.08)' },
  neck:         { label: 'Neck',        color: '#ec4899', bg: 'rgba(236,72,153,0.08)' },
  'full-body':  { label: 'Full Body',   color: '#00d4ff', bg: 'rgba(0,212,255,0.08)'  },
}

// ---- SVG silhouette poses per area ----
function AreaSilhouette({ area, color }: { area: BodyArea; color: string }) {
  const props = { stroke: color, strokeWidth: 3.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' }

  switch (area) {
    // Standing with arms raised (shoulders, neck)
    case 'shoulders':
    case 'neck':
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="40" cy="12" r="9" {...props} />
          <line x1="40" y1="21" x2="40" y2="58" {...props} />
          <line x1="40" y1="34" x2="18" y2="20" {...props} />
          <line x1="40" y1="34" x2="62" y2="20" {...props} />
          <line x1="40" y1="58" x2="26" y2="86" {...props} />
          <line x1="40" y1="58" x2="54" y2="86" {...props} />
        </svg>
      )

    // Hip hinge / squat (hips)
    case 'hips':
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="55" cy="10" r="9" {...props} />
          <path d="M55 19 L42 44" {...props} />
          <line x1="50" y1="30" x2="30" y2="24" {...props} />
          <line x1="50" y1="30" x2="68" y2="24" {...props} />
          <path d="M42 44 L22 72" {...props} />
          <path d="M42 44 L54 72" {...props} />
        </svg>
      )

    // Forward fold (hamstrings)
    case 'hamstrings':
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="55" cy="10" r="9" {...props} />
          <path d="M55 19 L38 40" {...props} />
          <path d="M38 40 L22 52" {...props} />
          <path d="M38 40 L54 52" {...props} />
          <line x1="38" y1="40" x2="26" y2="72" {...props} />
          <line x1="38" y1="40" x2="50" y2="72" {...props} />
        </svg>
      )

    // On all fours (lower back)
    case 'lower-back':
      return (
        <svg viewBox="0 0 90 80" className={styles.silhouette} aria-hidden="true">
          <circle cx="72" cy="22" r="9" {...props} />
          <path d="M72 31 L50 44" {...props} />
          <line x1="50" y1="44" x2="28" y2="44" {...props} />
          <line x1="28" y1="44" x2="22" y2="68" {...props} />
          <line x1="50" y1="44" x2="50" y2="68" {...props} />
          <path d="M28 44 L22 28" {...props} />
        </svg>
      )

    // Lunge (knees)
    case 'knees':
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="40" cy="10" r="9" {...props} />
          <line x1="40" y1="19" x2="40" y2="50" {...props} />
          <line x1="40" y1="32" x2="22" y2="42" {...props} />
          <line x1="40" y1="32" x2="58" y2="42" {...props} />
          <path d="M40 50 L22 70 L18 88" {...props} />
          <path d="M40 50 L54 76" {...props} />
        </svg>
      )

    // Single leg balance (ankles)
    case 'ankles':
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="40" cy="10" r="9" {...props} />
          <line x1="40" y1="19" x2="40" y2="56" {...props} />
          <line x1="40" y1="32" x2="20" y2="44" {...props} />
          <line x1="40" y1="32" x2="60" y2="44" {...props} />
          <line x1="40" y1="56" x2="40" y2="90" {...props} />
          <path d="M40 68 L56 62" {...props} />
        </svg>
      )

    // Full body / world's greatest
    case 'full-body':
      return (
        <svg viewBox="0 0 90 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="64" cy="10" r="9" {...props} />
          <path d="M64 19 L52 44" {...props} />
          <line x1="56" y1="30" x2="36" y2="36" {...props} />
          <line x1="56" y1="30" x2="72" y2="20" {...props} />
          <path d="M52 44 L30 66" {...props} />
          <path d="M52 44 L64 72" {...props} />
          <line x1="30" y1="66" x2="22" y2="88" {...props} />
          <line x1="64" y1="72" x2="60" y2="90" {...props} />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 80 100" className={styles.silhouette} aria-hidden="true">
          <circle cx="40" cy="12" r="9" {...props} />
          <line x1="40" y1="21" x2="40" y2="58" {...props} />
          <line x1="40" y1="34" x2="22" y2="48" {...props} />
          <line x1="40" y1="34" x2="58" y2="48" {...props} />
          <line x1="40" y1="58" x2="28" y2="86" {...props} />
          <line x1="40" y1="58" x2="52" y2="86" {...props} />
        </svg>
      )
  }
}

// ---- Video embed with lazy click-to-load ----
function VideoEmbed({ embedUrl, altText }: { embedUrl: string; altText: string }) {
  const [loaded, setLoaded] = useState(false)

  if (!loaded) {
    return (
      <div className={styles.videoPreview} onClick={() => setLoaded(true)} role="button" tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setLoaded(true)}
        aria-label={`Load video: ${altText}`}>
        <div className={styles.playBtn} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <span className={styles.watchLabel}>Watch Demo</span>
      </div>
    )
  }

  return (
    <div className={styles.videoWrapper}>
      <iframe
        src={embedUrl}
        title={altText}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className={styles.iframe}
      />
    </div>
  )
}

// ---- External video link fallback ----
function VideoLink({ url }: { url: string; altText: string }) {
  return (
    <div className={styles.videoLinkBox}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32" aria-hidden="true">
        <path d="M15 10l4.553-2.276A1 1 0 0121 8.723v6.554a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <a href={url} target="_blank" rel="noopener noreferrer" className={styles.watchBtn}>
        Watch Demo
        <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true">
          <path d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"/>
          <path d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"/>
        </svg>
      </a>
    </div>
  )
}

// ---- Placeholder ----
function Placeholder({ exerciseName, area }: { exerciseName: string; area: BodyArea }) {
  const cfg = AREA_CONFIG[area]
  return (
    <div className={styles.placeholder} style={{ background: cfg.bg }}>
      <div className={styles.dotGrid} aria-hidden="true" />
      <div className={styles.silhouetteWrap} style={{ color: cfg.color }}>
        <AreaSilhouette area={area} color={cfg.color} />
      </div>
      <div className={styles.placeholderLabel}>
        <span className={styles.placeholderBadge} style={{ color: cfg.color, borderColor: cfg.color }}>
          Demo visual coming soon
        </span>
        <span className={styles.placeholderName}>{exerciseName}</span>
      </div>
    </div>
  )
}

// ---- Main component ----
export default function ExerciseVisual({ visual, exerciseName, targetArea }: ExerciseVisualProps) {
  const alt = visual?.altText ?? `${exerciseName} exercise demonstration`

  if (!visual || visual.visualType === 'placeholder') {
    return <Placeholder exerciseName={exerciseName} area={targetArea} />
  }

  if (visual.visualType === 'video') {
    if (visual.videoEmbedUrl) {
      return <VideoEmbed embedUrl={visual.videoEmbedUrl} altText={alt} />
    }
    if (visual.videoUrl) {
      return <VideoLink url={visual.videoUrl} altText={alt} />
    }
    return <Placeholder exerciseName={exerciseName} area={targetArea} />
  }

  if (visual.visualType === 'image' || visual.visualType === 'gif') {
    if (visual.imageUrl) {
      return (
        <div className={styles.imageWrapper}>
          <img
            src={visual.imageUrl}
            alt={alt}
            loading="lazy"
            className={styles.image}
            onError={e => {
              const wrapper = (e.currentTarget as HTMLImageElement).parentElement
              if (wrapper) wrapper.innerHTML = ''
            }}
          />
        </div>
      )
    }
    return <Placeholder exerciseName={exerciseName} area={targetArea} />
  }

  return <Placeholder exerciseName={exerciseName} area={targetArea} />
}
