import styles from './ProgressBar.module.css'

interface ProgressBarProps {
  current: number
  total: number
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.round((current / total) * 100)

  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>
        <span>Step {current} of {total}</span>
        <span className={styles.percent}>{percent}%</span>
      </div>
      <div className={styles.track} role="progressbar" aria-valuenow={current} aria-valuemin={1} aria-valuemax={total}>
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
