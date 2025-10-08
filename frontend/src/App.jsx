import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Challenges from './pages/Challenges.jsx'
import Me from './pages/Me.jsx'
import Navbar from './components/Navbar.jsx'
import Solve from './pages/Solve.jsx'
import Quizzes from './pages/Quizzes.jsx'
import Quiz from './pages/Quiz.jsx'
import Leaderboard from './pages/Leaderboard.jsx'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <main className="container" style={{ paddingTop: 24 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/quizzes/:slug" element={<Quiz />} />
            <Route path="/challenges/:slug/solve" element={<Solve />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/me" element={<Me />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="footer">CodeArena • Real-time coding battles</footer>
      </BrowserRouter>
    </div>
  )
}
