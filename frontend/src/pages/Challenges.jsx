import { useEffect, useState } from 'react'
import { endpoints } from '../api'
import { Card } from '../components/Card'

export default function Challenges(){
  const [items, setItems] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    endpoints.challenges().then(setItems).catch(e => setErr(String(e.message||e)))
  }, [])

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="row">
        <h2 style={{ margin: 0 }}>Défis</h2>
        <span className="right muted">{items.length} éléments</span>
      </div>
      {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
      <div className="grid grid-3">
        {items.map(ch => (
          <Card key={ch._id} title={ch.title} right={<span className={`badge ${ch.difficulty}`}>{ch.difficulty}</span>}>
            <div className="stack">
              <div className="muted">{(ch.description||'').slice(0, 140)}{(ch.description||'').length>140?'…':''}</div>
              <div className="row">
                <a className="btn primary" href={`/challenges/${ch.slug}/solve`}>Résoudre</a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
