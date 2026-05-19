import { useState, useCallback } from 'react'
import type { SavedRoutine, ReminderSettings } from '../types'

const STORAGE_KEY = 'mobilityfix_routines'
const MAX_ROUTINES = 10

function load(): SavedRoutine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as SavedRoutine[]
    // backward compat: old saves may lack name/totalMinutes
    return parsed.map(r => ({
      ...r,
      name: r.name ?? 'Saved Routine',
      totalMinutes: r.totalMinutes ?? 10,
    }))
  } catch {
    return []
  }
}

function persist(routines: SavedRoutine[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routines))
  } catch {
    // storage quota exceeded — silently fail
  }
}

export function useSavedRoutines() {
  const [routines, setRoutines] = useState<SavedRoutine[]>(load)

  const save = useCallback((routine: SavedRoutine) => {
    setRoutines(prev => {
      const updated = [routine, ...prev].slice(0, MAX_ROUTINES)
      persist(updated)
      return updated
    })
  }, [])

  const remove = useCallback((id: string) => {
    setRoutines(prev => {
      const updated = prev.filter(r => r.id !== id)
      persist(updated)
      return updated
    })
  }, [])

  const updateReminder = useCallback((id: string, reminder: ReminderSettings) => {
    setRoutines(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, reminder } : r)
      persist(updated)
      return updated
    })
  }, [])

  return { routines, save, remove, updateReminder }
}
