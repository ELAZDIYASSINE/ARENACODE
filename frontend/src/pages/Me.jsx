import { useEffect, useState } from 'react'
import { endpoints } from '../api'
import { Card } from '../components/Card'
import Button from '../components/Button'

export default function Me(){
  const [user, setUser] = useState(null)
  const [subs, setSubs] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    let mounted = true
    Promise.all([endpoints.me(), endpoints.mySubs()])
      .then(([me, my]) => { if (!mounted) return; setUser(me.user); setSubs(my) })
      .catch(e => setErr(String(e.message||e)))
    return () => { mounted = false }
  }, [])

  function logout(){ localStorage.removeItem('token'); window.location.href = '/' }

  if (!localStorage.getItem('token')) return <Card title="Authentification requise"><div>Veuillez vous connecter.</div></Card>

  return (
    <div className="grid" style={{ gap: 16 }}>
      {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}

      <Card title="Mon profil" right={<Button onClick={logout}>Se déconnecter</Button>}>
        {user ? (
          <div className="grid grid-3">
            <div className="card"><div className="card-body"><div className="muted">ID utilisateur</div><div>{user.id}</div></div></div>
            <div className="card"><div className="card-body"><div className="muted">Nom d'utilisateur</div><div>{user.username}</div></div></div>
            <div className="card"><div className="card-body"><div className="muted">Score</div><div>{subs.reduce((sum, s) => sum + (s.score || 0), 0)}</div></div></div>
          </div>
        ) : (
          <div>Chargement…</div>
        )}
      </Card>

      <Card title="Mes soumissions">
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Défi</th>
                <th>Réussi</th>
                <th>Score</th>
                <th>Temps (ms)</th>
                <th>Quand</th>
              </tr>
            </thead>
            <tbody>
              {subs.map(s => (
                <tr key={s._id}>
                  <td title={typeof s.challenge === 'object' ? (s.challenge?.title || '') : String(s.challenge)}>
                    {typeof s.challenge === 'object' ? (s.challenge?.title || 'unknown') : String(s.challenge)}
                  </td>
                  <td>{s.passed ? <span className="badge success">oui</span> : <span className="badge hard">non</span>}</td>
                  <td>{s.score}</td>
                  <td>{s.timeMs}</td>
                  <td>{new Date(s.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
