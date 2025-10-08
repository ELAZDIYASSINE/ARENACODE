import { useEffect, useState } from 'react'
import { endpoints } from '../api'
import { Card } from '../components/Card'

export default function Quizzes(){
  const [items, setItems] = useState([])
  const [err, setErr] = useState('')
  const [language, setLanguage] = useState('all')

  async function load(lang){
    setErr('')
    try{
      const data = await endpoints.quizzes(lang === 'all' ? undefined : lang)
      setItems(data)
    }catch(e){ setErr(String(e.message||e)) }
  }

  useEffect(() => { load(language) }, [language])

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="row">
        <h2 style={{ margin: 0 }}>Quizzes</h2>
        <div className="right row">
          <label className="label" style={{ margin: 0 }}>Language</label>
          <select className="input" value={language} onChange={e=>setLanguage(e.target.value)} style={{ width: 200 }}>
            <option value="all">All</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>
        </div>
      </div>
      <div className="muted">{items.length} items</div>
      {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
      <div className="grid grid-3">
        {items.map(q => (
          <Card key={q._id} title={q.title} right={<span className={`badge ${q.difficulty}`}>{q.difficulty}</span>}>
            <div className="stack">
              <div className="muted">{(q.description||'').slice(0, 140)}{(q.description||'').length>140?'…':''}</div>
              <div className="row">
                <a className="btn primary" href={`/quizzes/${q.slug}`}>Start</a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
