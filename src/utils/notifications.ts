import type { SavedRoutine } from '../types'

// Map of routine ID → active setTimeout handle
const activeTimers = new Map<string, ReturnType<typeof setTimeout>>()

export function notificationsSupported(): boolean {
  return 'Notification' in window
}

export function notificationPermission(): NotificationPermission {
  if (!notificationsSupported()) return 'denied'
  return Notification.permission
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!notificationsSupported()) return 'denied'
  if (Notification.permission !== 'default') return Notification.permission
  return Notification.requestPermission()
}

function msUntilTime(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number)
  const now = new Date()
  const target = new Date(now)
  target.setHours(h, m, 0, 0)
  if (target.getTime() <= now.getTime()) {
    // Already passed today — schedule for tomorrow
    target.setDate(target.getDate() + 1)
  }
  return target.getTime() - now.getTime()
}

export function scheduleReminder(routine: SavedRoutine, onOpen: () => void): void {
  cancelReminder(routine.id)
  if (!routine.reminder?.enabled || !routine.reminder.time) return
  if (Notification.permission !== 'granted') return

  const delay = msUntilTime(routine.reminder.time)
  const timer = setTimeout(() => {
    if (Notification.permission === 'granted') {
      const n = new Notification(`Time for your mobility routine: ${routine.name}`, {
        body: `${routine.totalMinutes} min · ${routine.assessment.problemArea.replace(/-/g, ' ')}`,
        icon: '/favicon.ico',
        tag: `mobilityfix-reminder-${routine.id}`,
      })
      n.onclick = () => {
        window.focus()
        onOpen()
      }
    }
    // Reschedule for the same time tomorrow
    scheduleReminder(routine, onOpen)
  }, delay)

  activeTimers.set(routine.id, timer)
}

export function cancelReminder(id: string): void {
  const t = activeTimers.get(id)
  if (t !== undefined) {
    clearTimeout(t)
    activeTimers.delete(id)
  }
}

export function scheduleAllReminders(routines: SavedRoutine[], onOpen: () => void): void {
  routines.forEach(r => {
    if (r.reminder?.enabled) scheduleReminder(r, onOpen)
  })
}
