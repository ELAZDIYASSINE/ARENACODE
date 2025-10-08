import { useEffect, useState } from 'react'
import { endpoints } from '../api'
import { Card } from '../components/Card'

export default function Leaderboard(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(()=>{
    (async ()=>{
      try{
        const data = await endpoints.leaderboard()
        setItems(Array.isArray(data.items)? data.items: [])
      }catch(e){ setErr(String(e.message||e)) }
      finally{ setLoading(false) }
    })()
  },[])

  return (
    <div className="grid" style={{ gap:16 }}>
      {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
      <Card title="Leaderboard">
        {loading ? (
          <div>Loading…</div>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User</th>
                  <th>Rating</th>
                  <th>Total Score</th>
                  <th>Submissions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, idx)=> (
                  <tr key={it.userId || idx}>
                    <td>{idx+1}</td>
                    <td>{it.username}</td>
                    <td>{it.rating}</td>
                    <td>{it.totalScore}</td>
                    <td>{it.submissions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
