import { Link } from 'react-router-dom'

export default function Navbar(){
  const token = localStorage.getItem('token')
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="brand">
          <span className="brand-badge" />
          <span>CodeArena</span>
        </div>
        <nav className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/quizzes">Quizzes</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          {token ? (
            <Link to="/me">Me</Link>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn primary" style={{ padding: '8px 12px' }}>Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
