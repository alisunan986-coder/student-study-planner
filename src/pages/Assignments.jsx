import { useMemo, useState } from 'react'
import Badge from '../components/Badge.jsx'
import { createId } from '../utils/id.js'
import { useLocalStorage } from '../utils/useLocalStorage.js'
import { daysUntil, parseDateOnly, startOfDay } from '../utils/date.js'

const ASSIGNMENTS_KEY = 'slp_assignments_v1'

function getAssignmentStatus(assignment) {
  if (assignment.completed) return 'Completed'

  const due = parseDateOnly(assignment.dueDate)
  if (!due) return 'Pending'

  const today = startOfDay(new Date())
  const dueDay = startOfDay(due)
  if (dueDay < today) return 'Overdue'

  return 'Pending'
}

function getTone(status) {
  if (status === 'Completed') return 'success'
  if (status === 'Overdue') return 'danger'
  return 'warning'
}

export default function Assignments() {
  const [assignments, setAssignments] = useLocalStorage(ASSIGNMENTS_KEY, [])
  const [filter, setFilter] = useState('All')

  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [estimatedHours, setEstimatedHours] = useState('')

  function addAssignment(e) {
    e.preventDefault()

    if (!title.trim() || !subject.trim() || !dueDate) return

    const next = {
      id: createId('asg'),
      title: title.trim(),
      subject: subject.trim(),
      dueDate,
      estimatedHours: Number(estimatedHours) || 0,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    }

    setAssignments((prev) => [next, ...prev])
    setTitle('')
    setSubject('')
    setDueDate('')
    setEstimatedHours('')
  }

  function toggleCompleted(id) {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a
        const nextCompleted = !a.completed
        return {
          ...a,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : null,
        }
      }),
    )
  }

  function removeAssignment(id) {
    setAssignments((prev) => prev.filter((a) => a.id !== id))
  }

  const visible = useMemo(() => {
    if (filter === 'Completed') return assignments.filter((a) => a.completed)
    if (filter === 'Pending') return assignments.filter((a) => !a.completed)
    return assignments
  }, [assignments, filter])

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Assignments</h1>
          <p className="pageSubtitle">
            Add assignments, track status, and filter your list.
          </p>
        </div>
        <div className="segmented" role="tablist" aria-label="Assignment filter">
          {['All', 'Pending', 'Completed'].map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? 'isActive' : ''}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="cardBody">
          <form onSubmit={addAssignment} className="formGrid">
            <div className="field" style={{ gridColumn: 'span 2' }}>
              <div className="label">Title</div>
              <input
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Read chapter 3 + notes"
              />
            </div>
            <div className="field">
              <div className="label">Subject</div>
              <input
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Biology"
              />
            </div>
            <div className="field">
              <div className="label">Due date</div>
              <input
                className="input"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div className="field">
              <div className="label">Estimated hours</div>
              <input
                className="input"
                type="number"
                min="0"
                step="0.5"
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(e.target.value)}
                placeholder="e.g. 2"
              />
            </div>
            <div className="field" style={{ gridColumn: 'span 3' }}>
              <div className="label">&nbsp;</div>
              <button className="btn btnPrimary" type="submit">
                Add assignment
              </button>
            </div>
          </form>
        </div>
      </div>

      <div style={{ height: 14 }} />

      {visible.length === 0 ? (
        <div className="emptyState">
          No assignments in this view. Add one above to get started.
        </div>
      ) : (
        <div className="list">
          {visible.map((a) => {
            const status = getAssignmentStatus(a)
            const due = parseDateOnly(a.dueDate)
            const days = due ? daysUntil(due) : null

            return (
              <div key={a.id} className="itemRow">
                <div className="itemMain">
                  <div className="itemTitle">
                    {a.title}{' '}
                    <Badge tone={getTone(status)}>{status}</Badge>
                  </div>
                  <div className="itemMeta">
                    <span>
                      <strong>Subject:</strong> {a.subject}
                    </span>
                    <span>
                      <strong>Due:</strong> {a.dueDate}
                      {typeof days === 'number' && !a.completed ? (
                        <>
                          {' '}
                          ({days === 0 ? 'today' : days > 0 ? `${days}d left` : `${Math.abs(days)}d overdue`})
                        </>
                      ) : null}
                    </span>
                    <span>
                      <strong>Est:</strong> {a.estimatedHours || 0}h
                    </span>
                  </div>
                </div>
                <div className="itemActions">
                  <button className="btn" type="button" onClick={() => toggleCompleted(a.id)}>
                    {a.completed ? 'Mark pending' : 'Mark completed'}
                  </button>
                  <button className="btn btnDanger" type="button" onClick={() => removeAssignment(a.id)}>
                    Delete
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


