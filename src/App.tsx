import { useState, useEffect } from 'react'
import type { AppView, AssessmentAnswers, Routine, SavedRoutine, ReminderSettings } from './types'
import { generateRoutine } from './utils/recommendationEngine'
import { scheduleAllReminders, scheduleReminder, cancelReminder } from './utils/notifications'
import { useSavedRoutines } from './hooks/useSavedRoutines'
import NavBar from './components/shared/NavBar'
import LandingPage from './components/LandingPage/LandingPage'
import AssessmentForm from './components/AssessmentForm/AssessmentForm'
import RoutineResult from './components/RoutineResult/RoutineResult'
import ExerciseLibrary from './components/ExerciseLibrary/ExerciseLibrary'
import SavedRoutines from './components/SavedRoutines/SavedRoutines'

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing')
  const [assessmentAnswers, setAssessmentAnswers] = useState<AssessmentAnswers | null>(null)
  const [generatedRoutine, setGeneratedRoutine] = useState<Routine | null>(null)
  const [lastSavedId, setLastSavedId] = useState<string | null>(null)

  const { routines, save, remove, updateReminder } = useSavedRoutines()

  // Schedule all active reminders on app load
  useEffect(() => {
    scheduleAllReminders(routines, () => setCurrentView('saved-routines'))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // intentionally only on mount — individual schedules handle themselves

  function handleAssessmentComplete(answers: AssessmentAnswers) {
    const routine = generateRoutine(answers)
    setAssessmentAnswers(answers)
    setGeneratedRoutine(routine)
    setLastSavedId(null)
    setCurrentView('routine-result')
  }

  function handleSaveRoutine(saved: SavedRoutine) {
    save(saved)
    setLastSavedId(saved.id)
  }

  function handleUpdateReminder(id: string, reminder: ReminderSettings) {
    updateReminder(id, reminder)
    // If disabling, cancel the timer; if enabling, schedule it
    if (!reminder.enabled) {
      cancelReminder(id)
    } else {
      const target = routines.find(r => r.id === id)
      if (target) scheduleReminder({ ...target, reminder }, () => setCurrentView('saved-routines'))
    }
  }

  function handleStartSavedRoutine(saved: SavedRoutine) {
    setAssessmentAnswers(saved.assessment)
    setGeneratedRoutine(saved.routine)
    setLastSavedId(saved.id) // marks it as already saved in RoutineResult
    setCurrentView('routine-result')
  }

  function handleNavigate(view: AppView) {
    setCurrentView(view)
    if (view === 'assessment') {
      setAssessmentAnswers(null)
      setGeneratedRoutine(null)
      setLastSavedId(null)
    }
  }

  return (
    <>
      <NavBar
        currentView={currentView}
        onNavigate={handleNavigate}
        savedCount={routines.length}
      />

      {currentView === 'landing' && (
        <LandingPage onNavigate={handleNavigate} />
      )}

      {currentView === 'assessment' && (
        <AssessmentForm
          onComplete={handleAssessmentComplete}
          onCancel={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'routine-result' && generatedRoutine && assessmentAnswers && (
        <RoutineResult
          routine={generatedRoutine}
          assessment={assessmentAnswers}
          onSave={handleSaveRoutine}
          onRestart={() => handleNavigate('assessment')}
          isSaved={lastSavedId !== null}
        />
      )}

      {currentView === 'exercise-library' && (
        <ExerciseLibrary />
      )}

      {currentView === 'saved-routines' && (
        <SavedRoutines
          routines={routines}
          onRemove={remove}
          onUpdateReminder={handleUpdateReminder}
          onStartRoutine={handleStartSavedRoutine}
        />
      )}
    </>
  )
}
