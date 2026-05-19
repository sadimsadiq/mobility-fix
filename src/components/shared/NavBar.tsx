import type { AppView } from '../../types'
import styles from './NavBar.module.css'

interface NavBarProps {
  currentView: AppView
  onNavigate: (view: AppView) => void
  savedCount: number
}

export default function NavBar({ currentView, onNavigate, savedCount }: NavBarProps) {
  return (
    <nav className={styles.nav}>
      <button
        className={styles.logo}
        onClick={() => onNavigate('landing')}
        aria-label="Go to home"
      >
        <span className={styles.logoIcon}>M</span>
        <span className={styles.logoText}>Mobility<span className={styles.logoAccent}>Fix</span></span>
      </button>

      <div className={styles.links}>
        <button
          className={`${styles.link} ${currentView === 'exercise-library' ? styles.active : ''}`}
          onClick={() => onNavigate('exercise-library')}
        >
          Exercise Library
        </button>
        <button
          className={`${styles.link} ${currentView === 'saved-routines' ? styles.active : ''}`}
          onClick={() => onNavigate('saved-routines')}
        >
          Saved Routines
          {savedCount > 0 && (
            <span className={styles.savedBadge}>{savedCount}</span>
          )}
        </button>
        <button
          className={`${styles.cta} ${currentView === 'assessment' ? styles.ctaActive : ''}`}
          onClick={() => onNavigate('assessment')}
        >
          Start Assessment
        </button>
      </div>
    </nav>
  )
}
