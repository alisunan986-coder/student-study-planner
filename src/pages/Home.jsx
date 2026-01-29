import StatCard from '../components/StatCard.jsx'
import Badge from '../components/Badge.jsx'
import { useLocalStorage } from '../utils/useLocalStorage.js'
import { daysUntil, formatLongDate, parseDateOnly, startOfDay } from '../utils/date.js'

const ASSIGNMENTS_KEY = 'slp_assignments_v1'
const EXAMS_KEY = 'slp_exams_v1'

function getGreeting(now = new Date()) {
  const hour = now.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function formatDaysLeftLabel(daysLeft) {
  if (daysLeft === 0) return 'Today'
  if (daysLeft === 1) return '1 day left'
  return `${daysLeft} days left`
}

export default function Home() {
  const [assignments] = useLocalStorage(ASSIGNMENTS_KEY, [])
  const [exams] = useLocalStorage(EXAMS_KEY, [])

  const today = startOfDay(new Date())
  const greeting = getGreeting()
  const todayLabel = formatLongDate(today)

  const completedAssignments = assignments.filter((a) => a.completed)
  const pendingAssignments = assignments.filter((a) => !a.completed)

  const overdueCount = pendingAssignments.filter((a) => {
    const due = parseDateOnly(a.dueDate)
    if (!due) return false
    return startOfDay(due) < today
  }).length

  const nearestExam = exams
    .map((e) => ({ ...e, dateObj: parseDateOnly(e.examDate) }))
    .filter((e) => e.dateObj)
    .map((e) => ({ ...e, daysLeft: daysUntil(e.dateObj, today) }))
    .filter((e) => e.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)[0]

  const nearestAssignment = pendingAssignments
    .map((a) => ({ ...a, dueObj: parseDateOnly(a.dueDate) }))
    .filter((a) => a.dueObj)
    .map((a) => ({ ...a, daysLeft: daysUntil(a.dueObj, today) }))
    .sort((a, b) => a.daysLeft - b.daysLeft)[0]

  let suggestion = 'Keep a steady routine: a little progress every day adds up.'
  if (overdueCount > 0) {
    suggestion = 'You have overdue assignments. Tackle the easiest overdue item first to build momentum.'
  } else if (nearestExam && nearestExam.daysLeft <= 7) {
    suggestion = `Exam coming soon: prioritize ${nearestExam.subject} with short daily review sessions.`
  } else if (pendingAssignments.length >= 5) {
    suggestion = 'You have multiple pending assignments. Break work into 30–45 minute chunks and finish one small piece today.'
  }

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">
            {greeting}
            {', '}
            <span style={{ color: 'var(--muted)', fontWeight: 700 }}>
              {todayLabel}
            </span>
          </h1>
          <p className="pageSubtitle">
            Quick snapshot of what matters most today.
          </p>
        </div>
      </div>

      <div className="grid3">
        <StatCard
          title="Nearest exam"
          value={
            nearestExam ? formatDaysLeftLabel(nearestExam.daysLeft) : 'No exams'
          }
          subtitle={
            nearestExam
              ? `${nearestExam.type} • ${nearestExam.subject} • ${nearestExam.examDate}`
              : 'Add an exam to see a countdown'
          }
        />
        <StatCard
          title="Nearest assignment"
          value={
            nearestAssignment ? formatDaysLeftLabel(nearestAssignment.daysLeft) : 'No pending'
          }
          subtitle={
            nearestAssignment
              ? `${nearestAssignment.title} • ${nearestAssignment.subject} • Due ${nearestAssignment.dueDate}`
              : 'You’re all caught up (or no assignments yet)'
          }
        />
        <StatCard
          title="Assignments status"
          value={`${completedAssignments.length} completed`}
          subtitle={`${pendingAssignments.length} pending • ${overdueCount} overdue`}
        />
      </div>

      <div style={{ height: 14 }} />

      <div className="card">
        <div className="cardHeader">
          <div className="pageTitle" style={{ fontSize: 16 }}>
            Smart suggestion{' '}
            {overdueCount > 0 ? <Badge tone="danger">Action</Badge> : <Badge tone="primary">Tip</Badge>}
          </div>
          <p className="pageSubtitle" style={{ marginBottom: 0 }}>
            {suggestion}
          </p>
        </div>
        <div className="cardBody">
          <div className="itemMeta">
          
          </div>
        </div>
      </div>
    </div>
  )
}


