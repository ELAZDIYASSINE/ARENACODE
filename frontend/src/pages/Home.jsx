import { useEffect, useState } from 'react'
import { endpoints } from '../api'
import Button from '../components/Button'
import { Card } from '../components/Card'

export default function Home() {
  const [health, setHealth] = useState('...')
  useEffect(() => { endpoints.health().then(() => setHealth('ok')).catch(() => setHealth('error')) }, [])

  return (
    <div className="grid" style={{ gap: 24 }}>
      <section className="card" style={{ overflow: 'hidden' }}>
        <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 24 }}>
          <div>
            <div className="badge" style={{ marginBottom: 10 }}>Status: {health === 'ok' ? <span className="badge success">online</span> : 'checking...'}</div>
            <h1 style={{ margin: '6px 0 10px', fontSize: 36 }}>Compete. Code. Conquer.</h1>
            <p style={{ opacity: .9, lineHeight: 1.7 }}>CodeArena is a real-time coding platform with live rooms, leaderboards and secure execution. Join public rooms or create private battles and climb the ranks.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <a href="/challenges" className="btn primary">Explore Challenges</a>
              <a href="/register" className="btn">Get Started</a>
            </div>
          </div>
          <div className="card" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,.12), rgba(13,17,23,.2))' }}>
            <div className="card-body">
              <pre style={{ margin:0, whiteSpace:'pre-wrap' }}>
{`// Welcome to CodeArena\nfunction battle(){\n  const you = '🔥';\n  const rival = '⚡';\n  return you + ' vs ' + rival;\n}`}              </pre>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-3">
        <Card title="Live Battles">
          Face rivals in real-time rooms with synchronized timers, chat and live scoring.
        </Card>
        <Card title="Secure Sandbox">
          Isolated runners with time and memory limits ensure fair, safe execution.
        </Card>
        <Card title="Rank & Leaderboard">
          Earn points for correctness and speed. Track your progress globally.
        </Card>
      </div>

      <Card title="Developer Links" right={<a href="http://localhost:4000/docs" target="_blank" rel="noreferrer" className="btn">Open Swagger</a>}>
        <div>Swagger Docs available at <code>http://localhost:4000/docs</code>.</div>
      </Card>
    </div>
  )
}
