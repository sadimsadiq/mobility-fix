import styles from './SafetyNotice.module.css'

interface SafetyNoticeProps {
  compact?: boolean
}

export default function SafetyNotice({ compact = false }: SafetyNoticeProps) {
  if (compact) {
    return (
      <div className={`${styles.notice} ${styles.compact}`}>
        <span className={styles.icon}>⚠</span>
        <span>This app is for general mobility guidance, not medical diagnosis.</span>
      </div>
    )
  }

  return (
    <div className={styles.notice}>
      <div className={styles.header}>
        <span className={styles.icon}>⚠</span>
        <strong>Caution — Pain Level Detected</strong>
      </div>
      <p className={styles.body}>
        Based on your assessment, we've set your routine to <strong>gentle movements only</strong>.
        Avoid anything that increases your pain. If you're experiencing sharp pain, numbness,
        tingling, or swelling, please consult a healthcare professional before continuing.
      </p>
      <p className={styles.disclaimer}>
        This app is for general mobility guidance and education only — not medical diagnosis or treatment.
      </p>
    </div>
  )
}
