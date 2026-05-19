import type { AppView } from '../../types'
import styles from './LandingPage.module.css'

interface LandingPageProps {
  onNavigate: (view: AppView) => void
}

const AREAS = [
  { label: 'Hips', icon: '🦵' },
  { label: 'Lower Back', icon: '🔙' },
  { label: 'Shoulders', icon: '💪' },
  { label: 'Ankles', icon: '🦶' },
  { label: 'Hamstrings', icon: '🏃' },
  { label: 'Knees', icon: '🦴' },
  { label: 'Neck', icon: '🧘' },
  { label: 'Full Body', icon: '🏋️' },
]

const STATS = [
  { value: '35+', label: 'Exercises' },
  { value: '8', label: 'Body Areas' },
  { value: '100%', label: 'Free' },
]

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.pill}>For Athletes & Active People</div>
          <h1 className={styles.headline}>
            Find the Right Mobility<br />
            <span className={styles.accentText}>Routine for Your Body</span>
          </h1>
          <p className={styles.subheadline}>
            Answer a few questions about your pain area, goals, and available time.
            Get a personalized mobility routine — built for how athletes actually train.
          </p>
          <div className={styles.heroActions}>
            <button
              className={styles.ctaPrimary}
              onClick={() => onNavigate('assessment')}
            >
              Start Assessment
              <span className={styles.ctaArrow}>→</span>
            </button>
            <button
              className={styles.ctaSecondary}
              onClick={() => onNavigate('exercise-library')}
            >
              Browse Library
            </button>
          </div>
          <div className={styles.stats}>
            {STATS.map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.glowOrb} />
          <div className={styles.bodyDiagram}>
            <div className={styles.diagramTitle}>Target Any Area</div>
            <div className={styles.areaGrid}>
              {AREAS.map(area => (
                <button
                  key={area.label}
                  className={styles.areaChip}
                  onClick={() => onNavigate('assessment')}
                  title={`Start ${area.label} routine`}
                >
                  <span className={styles.areaIcon}>{area.icon}</span>
                  <span>{area.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <p className={styles.sectionSub}>Three steps to your personalized routine</p>
        </div>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepNum}>01</div>
            <h3 className={styles.stepTitle}>Assess</h3>
            <p className={styles.stepDesc}>
              Tell us your problem area, pain level, when it occurs, and what equipment you have.
            </p>
          </div>
          <div className={styles.stepArrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepNum}>02</div>
            <h3 className={styles.stepTitle}>Get Your Routine</h3>
            <p className={styles.stepDesc}>
              Receive a structured warm-up, main drills, activation work, and cooldown — timed to your schedule.
            </p>
          </div>
          <div className={styles.stepArrow}>→</div>
          <div className={styles.step}>
            <div className={styles.stepNum}>03</div>
            <h3 className={styles.stepTitle}>Move Better</h3>
            <p className={styles.stepDesc}>
              Follow step-by-step instructions with common mistakes flagged so you train smart, not just hard.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className={styles.footer}>
        <p className={styles.disclaimer}>
          This app is for general mobility guidance and education only — not medical diagnosis or treatment.
          Consult a healthcare professional for injury assessment.
        </p>
      </footer>
    </main>
  )
}
