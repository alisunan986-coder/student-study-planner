import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import StudyPlanner from './pages/StudyPlanner.jsx'
import Assignments from './pages/Assignments.jsx'
import Exams from './pages/Exams.jsx'
import FocusMode from './pages/FocusMode.jsx'
import Progress from './pages/Progress.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  return (
    <div className="appShell">
      <Navbar />
      <main className="appMain">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/study-planner" element={<StudyPlanner />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/focus" element={<FocusMode />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

