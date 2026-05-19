import type { Difficulty } from '../../types'
import styles from './DifficultyBadge.module.css'

interface DifficultyBadgeProps {
  difficulty: Difficulty
}

const LABELS: Record<Difficulty, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[difficulty]}`}>
      {LABELS[difficulty]}
    </span>
  )
}
