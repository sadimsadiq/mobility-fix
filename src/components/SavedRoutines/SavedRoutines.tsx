import { useState } from 'react'
import type { SavedRoutine, ReminderSettings, BodyArea } from '../../types'
import {
  notificationsSupported,
  notificationPermission,
  requestNotificationPermission,
  scheduleReminder,
  cancelReminder,
} from '../../utils/notifications'
import styles from './SavedRoutines.module.css'

interface SavedRoutinesProps {
  routines: SavedRoutine[]
  onRemove: (id: string) => void
  onUpdateReminder: (id: string, reminder: ReminderSettings) => void
  onStartRoutine: (routine: SavedRoutine) => void
}

const AREA_COLORS: Record<BodyArea, string> = {
  hips: '#f97316',
  'lower-back': '#3b82f6',
  shoulders: '#a855f7',
  ankles: '#2ed573',
  hamstrings: '#eab308',
  knees: '#14b8a6',
  neck: '#ec4899',
  'full-body': '#00d4ff',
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

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function exerciseCount(r: SavedRoutine): number {
  return r.routine.warmup.length + r.routine.main.length + r.routine.activation.length + r.routine.cooldown.length
}

export default function SavedRoutines({
  routines,
  onRemove,
  onUpdateReminder,
  onStartRoutine,
}: SavedRoutinesProps) {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Saved Routines</h1>
            <p className={styles.sub}>
              {routines.length === 0
                ? 'Your personal mobility training plans'
                : `${routines.length} saved routine${routines.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>

        {routines.length === 0 ? (
          <EmptyState />
        ) : (
          <div className={styles.grid}>
            {routines.map(r => (
              <RoutineCard
                key={r.id}
                routine={r}
                onRemove={onRemove}
                onUpdateReminder={onUpdateReminder}
                onStartRoutine={onStartRoutine}
              />
            ))}
          </div>
        )}

        <div className={styles.browserNote}>
          <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
          </svg>
          Browser reminders work best when the app is open. Full background reminders can be added later with push notifications.
        </div>
      </div>
    </main>
  )
}

function EmptyState() {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="40" height="40" aria-hidden="true">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12h6M9 16h4" strokeLinecap="round"/>
        </svg>
      </div>
      <p className={styles.emptyTitle}>No saved routines yet</p>
      <p className={styles.emptySub}>Complete an assessment and save your first routine.</p>
    </div>
  )
}

interface RoutineCardProps {
  routine: SavedRoutine
  onRemove: (id: string) => void
  onUpdateReminder: (id: string, reminder: ReminderSettings) => void
  onStartRoutine: (routine: SavedRoutine) => void
}

function RoutineCard({ routine, onRemove, onUpdateReminder, onStartRoutine }: RoutineCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [reminderOpen, setReminderOpen] = useState(false)
  const [pendingTime, setPendingTime] = useState(routine.reminder?.time ?? '08:00')
  const [permDenied, setPermDenied] = useState(false)

  const color = AREA_COLORS[routine.assessment.problemArea]
  const count = exerciseCount(routine)
  const isReminderOn = routine.reminder?.enabled === true

  async function handleToggleReminder() {
    if (isReminderOn) {
      // Disable
      const updated: ReminderSettings = { enabled: false, time: routine.reminder?.time ?? '08:00' }
      onUpdateReminder(routine.id, updated)
      cancelReminder(routine.id)
      setReminderOpen(false)
      setPermDenied(false)
    } else {
      // Enable — check / request permission first
      if (!notificationsSupported()) {
        setPermDenied(true)
        return
      }
      let perm = notificationPermission()
      if (perm === 'default') {
        perm = await requestNotificationPermission()
      }
      if (perm !== 'granted') {
        setPermDenied(true)
        return
      }
      setPermDenied(false)
      setReminderOpen(true)
    }
  }

  function saveReminderTime() {
    const updated: ReminderSettings = { enabled: true, time: pendingTime }
    onUpdateReminder(routine.id, updated)
    scheduleReminder({ ...routine, reminder: updated }, () => { /* navigated to saved-routines via App */ })
    setReminderOpen(false)
  }

  function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    cancelReminder(routine.id)
    onRemove(routine.id)
  }

  return (
    <div className={styles.card} style={{ '--area-color': color } as React.CSSProperties}>
      <div className={styles.cardAccent} style={{ background: color }} />

      <div className={styles.cardBody}>
        {/* Top row */}
        <div className={styles.cardTop}>
          <span className={styles.areaBadge} style={{ color, borderColor: `${color}40`, background: `${color}12` }}>
            {AREA_LABELS[routine.assessment.problemArea]}
          </span>
          {isReminderOn && (
            <span className={styles.reminderBadge} title={`Daily reminder at ${routine.reminder!.time}`}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="11" height="11" aria-hidden="true">
                <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zM8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"/>
              </svg>
              {routine.reminder!.time}
            </span>
          )}
        </div>

        {/* Name */}
        <h2 className={styles.routineName}>{routine.name}</h2>

        {/* Stats */}
        <div className={styles.stats}>
          <span className={styles.stat}>
            <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true">
              <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
              <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
            </svg>
            {routine.totalMinutes} min
          </span>
          <span className={styles.statSep}>·</span>
          <span className={styles.stat}>
            <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true">
              <path d="M6 1a1 1 0 0 0-1 1v1H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V2a1 1 0 0 0-2 0v1H6V2a1 1 0 0 0-1-1zm0 5a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2H6z"/>
            </svg>
            {count} exercise{count !== 1 ? 's' : ''}
          </span>
          <span className={styles.statSep}>·</span>
          <span className={styles.stat}>{formatDate(routine.date)}</span>
        </div>

        {/* Reminder section */}
        <div className={styles.reminderSection}>
          {permDenied && (
            <div className={styles.permError}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
                <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
              </svg>
              {notificationsSupported()
                ? 'Notification permission was denied. Enable it in your browser settings to use reminders.'
                : 'Your browser does not support notifications.'}
            </div>
          )}

          {reminderOpen && (
            <div className={styles.reminderEdit}>
              <label className={styles.timeLabel}>Daily reminder time</label>
              <div className={styles.reminderRow}>
                <input
                  type="time"
                  value={pendingTime}
                  onChange={e => setPendingTime(e.target.value)}
                  className={styles.timeInput}
                  aria-label="Reminder time"
                />
                <button className={styles.reminderSaveBtn} onClick={saveReminderTime}>
                  Set Reminder
                </button>
                <button className={styles.reminderCancelBtn} onClick={() => setReminderOpen(false)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {!reminderOpen && (
            <button
              className={`${styles.reminderToggle} ${isReminderOn ? styles.reminderOn : ''}`}
              onClick={handleToggleReminder}
              aria-pressed={isReminderOn}
            >
              <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
                <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zM8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"/>
              </svg>
              {isReminderOn ? `Reminder on · ${routine.reminder!.time}` : 'Set Reminder'}
            </button>
          )}

          {isReminderOn && !reminderOpen && (
            <button
              className={styles.editReminderBtn}
              onClick={() => { setPendingTime(routine.reminder!.time); setReminderOpen(true) }}
            >
              Edit time
            </button>
          )}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.startBtn} onClick={() => onStartRoutine(routine)}>
            <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M6.271 5.055a.5.5 0 0 1 .52.038l3.5 2.5a.5.5 0 0 1 0 .814l-3.5 2.5A.5.5 0 0 1 6 10.5v-5a.5.5 0 0 1 .271-.445z"/>
            </svg>
            Start Routine
          </button>
          {confirmDelete ? (
            <div className={styles.confirmDelete}>
              <span>Delete?</span>
              <button className={styles.confirmDeleteYes} onClick={handleDelete}>Yes, delete</button>
              <button className={styles.confirmDeleteNo} onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          ) : (
            <button className={styles.deleteBtn} onClick={handleDelete} aria-label={`Delete ${routine.name}`}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13" aria-hidden="true">
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
              </svg>
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
