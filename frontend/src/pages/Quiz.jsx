import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { endpoints } from '../api'
import { Card } from '../components/Card'
import Button from '../components/Button'

export default function Quiz(){
  const { slug } = useParams()
  const [quiz, setQuiz] = useState(null)
  const [err, setErr] = useState('')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    endpoints.quiz(slug)
      .then(q => { setQuiz(q); setAnswers(new Array(q.questions?.length || 0).fill(null)) })
      .catch(e => setErr(String(e.message||e)))
  }, [slug])

  if (!quiz) return <div>Loading…</div>

  const q = quiz.questions?.[idx]
  const total = quiz.questions?.length || 0

  function pick(i){
    const next = answers.slice();
    next[idx] = i; setAnswers(next)
  }

  async function onSubmit(){
    if (!localStorage.getItem('token')){ setErr('Please login to submit'); return }
    setErr(''); setSubmitting(true)
    try {
      const r = await endpoints.submitQuiz(quiz._id, answers)
      setResult(r)
    } catch(e){ setErr(String(e.message||e)) }
    finally{ setSubmitting(false) }
  }

  return (
    <div className="grid" style={{ gap:16 }}>
      {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
      <Card title={quiz.title} right={<span className={`badge ${quiz.difficulty}`}>{quiz.difficulty}</span>}>
        <div className="row" style={{ marginBottom: 8 }}>
          <span className="muted">Question {idx+1} / {total}</span>
          <span className="right" />
        </div>
        {q ? (
          <div className="grid" style={{ gap:12 }}>
            <div className="card"><div className="card-body">
              <pre style={{ margin:0, whiteSpace:'pre-wrap' }}>{q.snippet}</pre>
            </div></div>
            <div className="grid">
              {q.choices?.map((c, i) => (
                <label key={i} className="card" style={{ cursor:'pointer' }}>
                  <div className="card-body row">
                    <input type="radio" name={`q${idx}`} checked={answers[idx]===i} onChange={()=>pick(i)} />
                    <span>{c.text}</span>
                  </div>
                </label>
              ))}
            </div>
            <div className="row">
              <Button onClick={()=> setIdx(Math.max(0, idx-1))} disabled={idx===0}>Prev</Button>
              <Button onClick={()=> setIdx(Math.min(total-1, idx+1))} disabled={idx===total-1}>Next</Button>
              <span className="right" />
              <Button variant="primary" onClick={onSubmit} disabled={submitting || answers.includes(null)}>
                {submitting ? 'Submitting…' : 'Submit Quiz'}
              </Button>
            </div>
          </div>
        ) : <div>Invalid question.</div>}
      </Card>

      {result && (
        <Card title="Result">
          <div className="row" style={{ gap:8 }}>
            <span className="badge">Score: {result.score}</span>
            <span className="badge">Correct: {result.correct}/{result.total}</span>
          </div>
          <div className="grid" style={{ gap:8, marginTop:12 }}>
            {result.results?.map((r,i)=> (
              <div key={i} className="row">
                <span className={`badge ${r.correct?'success':'hard'}`}>Q{i+1} {r.correct?'Correct':'Wrong'}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
