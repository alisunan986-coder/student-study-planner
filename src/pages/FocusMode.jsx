import { useEffect, useState } from 'react'

const FOCUS_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const mm = String(minutes).padStart(2, '0')
  const ss = String(seconds).padStart(2, '0')
  return `${mm}:${ss}`
}

export default function FocusMode() {
  const [isFocus, setIsFocus] = useState(true)
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Auto-switch modes when timer hits 0.
          const nextIsFocus = !isFocus
          setIsFocus(nextIsFocus)
          return nextIsFocus ? FOCUS_SECONDS : BREAK_SECONDS
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(id)
  }, [isRunning, isFocus])

  function start() {
    setIsRunning(true)
  }

  function pause() {
    setIsRunning(false)
  }

  function reset() {
    setIsRunning(false)
    setIsFocus(true)
    setSecondsLeft(FOCUS_SECONDS)
  }

  const modeLabel = isFocus ? 'Focus session' : 'Short break'

  return (
    <div className="container">
      <div className="pageHeader">
        <div>
          <h1 className="pageTitle">Focus mode</h1>
          <p className="pageSubtitle">
            Simple 25 / 5 Pomodoro timer in a distraction‑light layout.
          </p>
        </div>
      </div>

      <div className="card">
        <div className="timer">
          <div className="timerTime">{formatTime(secondsLeft)}</div>
          <div className="timerMode">{modeLabel}</div>
          <div style={{ height: 16 }} />
          <div className="btnRow">
            {isRunning ? (
              <button className="btn" type="button" onClick={pause}>
                Pause
              </button>
            ) : (
              <button className="btn btnPrimary" type="button" onClick={start}>
                Start
              </button>
            )}
            <button className="btn" type="button" onClick={reset}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


