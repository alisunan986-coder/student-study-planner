import StatCard from '../components/StatCard.jsx'
import { useLocalStorage } from '../utils/useLocalStorage.js'

const ASSIGNMENTS_KEY = 'slp_assignments_v1'
const STUDY_KEY = 'slp_study_tasks_v1'

export default function Progress() {
  const [assignments] = useLocalStorage(ASSIGNMENTS_KEY, [])
  const [tasks] = useLocalStorage(STUDY_KEY, [])

  const completedAssignments = assignments.filter((a) => a.completed).length
  const totalAssignments = assignments.length

  const completedSessions = tasks.filter((t) => t.completed).length
  const totalSessions = tasks.length

  // Very simple "weekly" summary:
  const weekSummary =
    completedSessions + completedAssignments === 0
      ? 'No activity recorded yet. Once you start completing sessions and assignments, a quick summary will appear here.'
      : 'Nice work — keep showing up. Aim for a few short sessions across the week instead of one long cram.'

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Progress</h1>
          <p className="pageSubtitle">
            Light‑weight overview of how you are doing over time.
          </p>
        </div>
      </div>

      <div className="grid3">
        <StatCard
          title="Study sessions completed"
          value={completedSessions}
          subtitle={`${totalSessions} total planned`}
        />
        <StatCard
          title="Assignments completed"
          value={completedAssignments}
          subtitle={`${totalAssignments} total assignments`}
        />
        <StatCard
          title="Consistency hint"
          value={completedSessions + completedAssignments}
          subtitle="Completed items (sessions + assignments)"
        />
      </div>

      <div style={{ height: 14 }} />

      <div className="card">
        <div className="cardBody">
          <h2 className="pageTitle" style={{ fontSize: 16, margin: 0 }}>
            Weekly progress summary
          </h2>
          <p className="pageSubtitle" style={{ marginTop: 8 }}>
            {weekSummary}
          </p>
        </div>
      </div>
    </div>
  )
}


