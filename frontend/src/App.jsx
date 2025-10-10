import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Challenges from './pages/Challenges.jsx'
import Me from './pages/Me.jsx'
import Navbar from './components/Navbar.jsx'
import FloatingChat from './components/FloatingChat.jsx'
import Solve from './pages/Solve.jsx'
import Leaderboard from './pages/Leaderboard.jsx'

// Component to conditionally render the chat
function ChatMount() {
  const location = useLocation()
  const hideOnSolve = /^\/challenges\/[^/]+\/solve/.test(location.pathname)
  if (hideOnSolve) return null
  return <FloatingChat room="global:site" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container" style={{ paddingTop: 24 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/challenges/:slug/solve" element={<Solve />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/me" element={<Me />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ChatMount />
      <footer className="footer">CodeArena • Duels de code en temps réel</footer>
    </BrowserRouter>
  )
}
