import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { endpoints } from '../api'

export default function Navbar(){
  const token = localStorage.getItem('token')
  const [username, setUsername] = useState(null)

  useEffect(() => {
    let ignore = false
    async function load() {
      if (!token) { setUsername(null); return }
      try {
        const data = await endpoints.me()
        if (!ignore) setUsername(data?.user?.username || null)
      } catch {
        if (!ignore) setUsername(null)
      }
    }
    load()
    return () => { ignore = true }
  }, [token])
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="brand">
          <span className="brand-badge" />
          <span>CodeArena</span>
        </div>
        <nav className="navlinks">
          <Link to="/">Accueil</Link>
          <Link to="/leaderboard">Classement</Link>
          {token ? (
            <Link to="/me">{username || 'Moi'}</Link>
          ) : (
            <>
              <Link to="/login">Connexion</Link>
              <Link to="/register" className="btn primary" style={{ padding: '8px 12px' }}>Créer un compte</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
