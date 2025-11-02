import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import StudentDashboard from './pages/StudentDashboard'
import StudentProfile from './pages/StudentProfile'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<StudentDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/profile" element={<StudentProfile />} />
    </Routes>
  )
}

export default App

