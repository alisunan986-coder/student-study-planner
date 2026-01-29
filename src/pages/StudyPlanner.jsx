import { useState } from 'react'
import { createId } from '../utils/id.js'
import { useLocalStorage } from '../utils/useLocalStorage.js'
import Badge from '../components/Badge.jsx'
import { parseDateOnly } from '../utils/date.js'

const STUDY_KEY = 'slp_study_tasks_v1'

export default function StudyPlanner() {
  const [tasks, setTasks] = useLocalStorage(STUDY_KEY, [])

  const [subject, setSubject] = useState('')
  const [topic, setTopic] = useState('')
  const [plannedDate, setPlannedDate] = useState('')
  const [duration, setDuration] = useState('')

  function addTask(e) {
    e.preventDefault()
    if (!subject.trim() || !topic.trim() || !plannedDate) return

    const next = {
      id: createId('task'),
      subject: subject.trim(),
      topic: topic.trim(),
      plannedDate,
      duration: Number(duration) || 0,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
    }

    setTasks((prev) => [next, ...prev])
    setSubject('')
    setTopic('')
    setPlannedDate('')
    setDuration('')
  }

  function toggleCompleted(id) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const nextCompleted = !t.completed
        return {
          ...t,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : null,
        }
      }),
    )
  }

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Study planner</h1>
          <p className="pageSubtitle">
            Plan what to study and tick sessions off as you go.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="cardBody">
          <form onSubmit={addTask} className="formGrid">
            <div className="field">
              <div className="label">Subject</div>
              <input
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Physics"
              />
            </div>
            <div className="field" style={{ gridColumn: 'span 2' }}>
              <div className="label">Topic</div>
              <input
                className="input"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Kinematics practice problems"
              />
            </div>
            <div className="field">
              <div className="label">Planned date</div>
              <input
                className="input"
                type="date"
                value={plannedDate}
                onChange={(e) => setPlannedDate(e.target.value)}
              />
            </div>
            <div className="field">
              <div className="label">Duration (hours)</div>
              <input
                className="input"
                type="number"
                min="0"
                step="0.5"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 1.5"
              />
            </div>
            <div className="field" style={{ gridColumn: 'span 3' }}>
              <div className="label">&nbsp;</div>
              <button className="btn btnPrimary" type="submit">
                Add study task
              </button>
            </div>
          </form>
        </div>
      </div>

      <div style={{ height: 14 }} />

      {tasks.length === 0 ? (
        <div className="emptyState">
          No study tasks yet. Add a subject and topic above to plan your next
          session.
        </div>
      ) : (
        <div className="list">
          {tasks.map((t) => {
            const dateObj = parseDateOnly(t.plannedDate)
            const dateLabel = dateObj
              ? t.plannedDate
              : 'No date set'
            return (
              <div key={t.id} className="itemRow">
                <div className="itemMain">
                  <div className="itemTitle">
                    {t.topic}{' '}
                    <Badge tone={t.completed ? 'success' : 'primary'}>
                      {t.completed ? 'Completed' : 'Planned'}
                    </Badge>
                  </div>
                  <div className="itemMeta">
                    <span>
                      <strong>Subject:</strong> {t.subject}
                    </span>
                    <span>
                      <strong>Date:</strong> {dateLabel}
                    </span>
                    <span>
                      <strong>Duration:</strong> {t.duration || 0}h
                    </span>
                  </div>
                </div>
                <div className="itemActions">
                  <button
                    className="btn"
                    type="button"
                    onClick={() => toggleCompleted(t.id)}
                  >
                    {t.completed ? 'Mark not done' : 'Mark completed'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}


