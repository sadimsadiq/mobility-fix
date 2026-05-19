import { useState, useMemo } from 'react'
import type { BodyArea, Difficulty, Equipment } from '../../types'
import { exercises } from '../../data/exercises'
import ExerciseCard from '../ExerciseCard/ExerciseCard'
import styles from './ExerciseLibrary.module.css'

const AREA_OPTIONS: { value: BodyArea | 'all'; label: string }[] = [
  { value: 'all', label: 'All Areas' },
  { value: 'hips', label: 'Hips' },
  { value: 'lower-back', label: 'Lower Back' },
  { value: 'shoulders', label: 'Shoulders' },
  { value: 'ankles', label: 'Ankles' },
  { value: 'hamstrings', label: 'Hamstrings' },
  { value: 'knees', label: 'Knees' },
  { value: 'neck', label: 'Neck' },
  { value: 'full-body', label: 'Full Body' },
]

const DIFFICULTY_OPTIONS: { value: Difficulty | 'all'; label: string }[] = [
  { value: 'all', label: 'Any Level' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
]

const EQUIPMENT_OPTIONS: { value: Equipment | 'all'; label: string }[] = [
  { value: 'all', label: 'Any Equipment' },
  { value: 'none', label: 'No Equipment' },
  { value: 'foam-roller', label: 'Foam Roller' },
  { value: 'resistance-band', label: 'Resistance Band' },
  { value: 'lacrosse-ball', label: 'Lacrosse Ball' },
  { value: 'yoga-mat', label: 'Yoga Mat' },
]

const videoCount = exercises.filter(
  ex => ex.visual?.visualType === 'video' && (ex.visual.videoEmbedUrl || ex.visual.videoUrl)
).length

export default function ExerciseLibrary() {
  const [search, setSearch] = useState('')
  const [areaFilter, setAreaFilter] = useState<BodyArea | 'all'>('all')
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all')
  const [equipmentFilter, setEquipmentFilter] = useState<Equipment | 'all'>('all')
  const [videoOnly, setVideoOnly] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return exercises.filter(ex => {
      if (areaFilter !== 'all' && ex.targetArea !== areaFilter) return false
      if (difficultyFilter !== 'all' && ex.difficulty !== difficultyFilter) return false
      if (equipmentFilter !== 'all') {
        if (equipmentFilter === 'none') {
          if (!ex.equipment.includes('none') && ex.equipment.length > 0) return false
        } else {
          if (!ex.equipment.includes(equipmentFilter)) return false
        }
      }
      if (videoOnly) {
        const hasVideo = ex.visual?.visualType === 'video' && (ex.visual.videoEmbedUrl || ex.visual.videoUrl)
        if (!hasVideo) return false
      }
      if (q) {
        const haystack = [ex.name, ex.targetArea, ...ex.tags].join(' ').toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [search, areaFilter, difficultyFilter, equipmentFilter, videoOnly])

  function clearFilters() {
    setSearch('')
    setAreaFilter('all')
    setDifficultyFilter('all')
    setEquipmentFilter('all')
    setVideoOnly(false)
  }

  const hasActiveFilter =
    search || areaFilter !== 'all' || difficultyFilter !== 'all' || equipmentFilter !== 'all' || videoOnly

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Exercise Library</h1>
            <p className={styles.sub}>{exercises.length} mobility exercises for athletes</p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className={styles.controls}>
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="search"
              placeholder="Search exercises, body areas, tags..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
              aria-label="Search exercises"
            />
            {search && (
              <button className={styles.clearSearch} onClick={() => setSearch('')} aria-label="Clear search">
                ✕
              </button>
            )}
          </div>

          <div className={styles.filterRow}>
            <FilterGroup
              label="Area"
              options={AREA_OPTIONS}
              value={areaFilter}
              onChange={v => setAreaFilter(v as BodyArea | 'all')}
            />
            <FilterGroup
              label="Level"
              options={DIFFICULTY_OPTIONS}
              value={difficultyFilter}
              onChange={v => setDifficultyFilter(v as Difficulty | 'all')}
            />
            <FilterGroup
              label="Equipment"
              options={EQUIPMENT_OPTIONS}
              value={equipmentFilter}
              onChange={v => setEquipmentFilter(v as Equipment | 'all')}
            />

            {/* Has demo video toggle */}
            <button
              className={`${styles.videoToggle} ${videoOnly ? styles.videoToggleActive : ''}`}
              onClick={() => setVideoOnly(v => !v)}
              title={videoCount === 0 ? 'No demo videos yet — coming soon' : `${videoCount} exercises with demo video`}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
                <path d="M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1zm4 0v6h8V1H4zm8 8H4v6h8V9zM1 1v2h2V1H1zm2 3H1v2h2V4zM1 7v2h2V7H1zm2 3H1v2h2v-2zm-2 3v2h2v-2H1zM15 1h-2v2h2V1zm-2 3v2h2V4h-2zm2 3h-2v2h2V7zm-2 3v2h2v-2h-2zm2 3h-2v2h2v-2z"/>
              </svg>
              Has Demo Video
              {videoCount > 0 && <span className={styles.videoCount}>{videoCount}</span>}
            </button>

            {hasActiveFilter && (
              <button className={styles.clearBtn} onClick={clearFilters}>
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className={styles.resultsHeader}>
          <span className={styles.resultCount}>
            {filtered.length} exercise{filtered.length !== 1 ? 's' : ''}
          </span>
          {videoOnly && videoCount === 0 && (
            <span className={styles.comingSoonNote}>Demo videos are being added — check back soon.</span>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🔎</span>
            <p>{videoOnly ? 'No exercises with demo videos yet. Videos are coming soon.' : 'No exercises match your filters.'}</p>
            <button className={styles.clearBtn} onClick={clearFilters}>Clear filters</button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(ex => (
              <ExerciseCard key={ex.id} exercise={ex} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

interface FilterGroupProps {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (v: string) => void
}

function FilterGroup({ options, value, onChange }: FilterGroupProps) {
  return (
    <div className={styles.filterGroup}>
      {options.map(opt => (
        <button
          key={opt.value}
          className={`${styles.filterPill} ${value === opt.value ? styles.active : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
