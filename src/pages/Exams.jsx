import { useMemo, useState } from 'react'
import Badge from '../components/Badge.jsx'
import { createId } from '../utils/id.js'
import { useLocalStorage } from '../utils/useLocalStorage.js'
import { daysUntil, parseDateOnly } from '../utils/date.js'

const EXAMS_KEY = 'slp_exams_v1'

function getExamStatus(daysLeft) {
  if (daysLeft < 0) return 'Passed'
  if (daysLeft === 0) return 'Today'
  return 'Upcoming'
}

function getTone(status) {
  if (status === 'Today') return 'primary'
  if (status === 'Upcoming') return 'warning'
  return 'neutral'
}

export default function Exams() {
  const [exams, setExams] = useLocalStorage(EXAMS_KEY, [])

  const [type, setType] = useState('Mid')
  const [subject, setSubject] = useState('')
  const [examDate, setExamDate] = useState('')

  function addExam(e) {
    e.preventDefault()
    if (!subject.trim() || !examDate) return

    const next = {
      id: createId('exam'),
      type,
      subject: subject.trim(),
      examDate,
      createdAt: new Date().toISOString(),
    }

    setExams((prev) => [next, ...prev])
    setSubject('')
    setExamDate('')
    setType('Mid')
  }

  function removeExam(id) {
    setExams((prev) => prev.filter((x) => x.id !== id))
  }

  const sorted = useMemo(() => {
    return [...exams].sort((a, b) => {
      const ad = parseDateOnly(a.examDate)?.getTime() ?? 0
      const bd = parseDateOnly(b.examDate)?.getTime() ?? 0
      return ad - bd
    })
  }, [exams])

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Exams</h1>
          <p className="pageSubtitle">
            Add exams and see countdown cards automatically.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="cardBody">
          <form onSubmit={addExam} className="formGrid">
            <div className="field">
              <div className="label">Exam type</div>
              <select
                className="select"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Mid">Mid</option>
                <option value="Final">Final</option>
              </select>
            </div>
            <div className="field" style={{ gridColumn: 'span 2' }}>
              <div className="label">Subject</div>
              <input
                className="input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Calculus"
              />
            </div>
            <div className="field">
              <div className="label">Exam date</div>
              <input
                className="input"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
              />
            </div>
            <div className="field" style={{ gridColumn: 'span 4' }}>
              <button className="btn btnPrimary" type="submit">
                Add exam
              </button>
            </div>
          </form>
        </div>
      </div>

      <div style={{ height: 14 }} />

      {sorted.length === 0 ? (
        <div className="emptyState">
          No exams yet. Add one above to see a countdown card.
        </div>
      ) : (
        <div className="grid2">
          {sorted.map((e) => {
            const dateObj = parseDateOnly(e.examDate)
            const daysLeft = dateObj ? daysUntil(dateObj) : 0
            const status = getExamStatus(daysLeft)

            return (
              <div key={e.id} className="card">
                <div className="cardBody">
                  <div className="itemTitle">
                    {e.subject} <Badge tone={getTone(status)}>{status}</Badge>
                  </div>
                  <div className="itemMeta" style={{ marginTop: 8 }}>
                    <span>
                      <strong>Type:</strong> {e.type}
                    </span>
                    <span>
                      <strong>Date:</strong> {e.examDate}
                    </span>
                  </div>
                  <div style={{ height: 12 }} />
                  <div className="statValue" style={{ fontSize: 28 }}>
                    {status === 'Passed' ? '—' : `${daysLeft}d`}
                  </div>
                  <div className="statSubtitle">
                    {status === 'Passed'
                      ? 'This exam date has passed.'
                      : status === 'Today'
                        ? 'Good luck — it’s today!'
                        : 'Days remaining'}
                  </div>
                  <div style={{ height: 12 }} />
                  <div className="btnRow">
                    <button
                      className="btn btnDanger"
                      type="button"
                      onClick={() => removeExam(e.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}


