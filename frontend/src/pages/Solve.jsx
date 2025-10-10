import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { endpoints } from '../api'
import { Card } from '../components/Card'
import Button from '../components/Button'

export default function Solve() {
  const { slug } = useParams()
  const [challenge, setChallenge] = useState(null)
  const [language, setLanguage] = useState('javascript')
  const [code, setCode] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    endpoints.challenge(slug)
      .then((c) => {
        setChallenge(c)
        setCode(c?.starterCode?.[language] || '')
      })
      .catch(e => setErr(String(e.message || e)))
  }, [slug])

  useEffect(() => {
    if (!challenge) return
    setCode(challenge?.starterCode?.[language] || '')
  }, [language, challenge])

  const testCount = challenge?.testCases?.length || 0

  async function onSubmit() {
    setErr('')
    setResult(null)
    setSubmitting(true)
    try {
      if (!localStorage.getItem('token')) {
        setErr('Veuillez vous connecter pour soumettre.')
        setSubmitting(false)
        return
      }
      if (!code || !code.trim()) {
        setErr('Veuillez écrire du code avant de soumettre.')
        setSubmitting(false)
        return
      }
      const body = { challengeId: challenge._id, language, code }
      const r = await endpoints.submit(body)
      setResult(r)
    } catch (e) {
      setErr(String(e.message || e))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      {err && <div className="badge hard" style={{ display: 'inline-block' }}>{err}</div>}

      <Card
        title={challenge ? challenge.title : 'Chargement…'}
        right={challenge && <span className={`badge ${challenge.difficulty}`}>{challenge.difficulty}</span>}
      >
        {challenge ? (
          <div className="grid" style={{ gap: 16 }}>
            <div className="muted">{challenge.description}</div>

            <div className="row">
              <label className="label">Langage</label>
              <select
                className="input"
                value={language}
                onChange={e => setLanguage(e.target.value)}
                style={{ maxWidth: 220 }}
              >
                <option value="javascript">JavaScript (Node)</option>
                <option value="python">Python 3</option>
              </select>
              <span className="right muted">{testCount} tests</span>
            </div>

            <div className="card">
              <div className="card-body">
                <textarea
                  className="input"
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  style={{
                    height: 300,
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
                  }}
                />
              </div>
            </div>

            <div className="row">
              <Button onClick={onSubmit} variant="primary" disabled={submitting}>
                {submitting ? 'Envoi…' : 'Soumettre la solution'}
              </Button>
              <span className="muted">
                Votre programme doit lire l'entrée sur stdin et écrire la sortie sur stdout.
              </span>
            </div>
          </div>
        ) : (
          <div>Chargement…</div>
        )}
      </Card>

      {result && (
        <Card title="Résultat">
          <div className="grid" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 8 }}>
              <span className={`badge ${result.ok ? 'success' : 'hard'}`}>
                {result.ok ? 'Correct' : 'Incorrect'}
              </span>
              <span className="badge">Réussis : {result.passedTests}/{result.totalTests}</span>
              <span className="badge">Score : {result.score}</span>
              <span className="badge">Temps : {result.timeMs} ms</span>
            </div>

            {Array.isArray(result.results) && (
              <div style={{ overflowX: 'auto' }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Entrée</th>
                      <th>Attendu</th>
                      <th>Obtenu</th>
                      <th>Statut</th>
                      <th>Temps (ms)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.results.map((r, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>
                          <pre style={{ margin: 0 }}>
                            {String(r.input).slice(0, 120)}
                            {String(r.input).length > 120 ? '…' : ''}
                          </pre>
                        </td>
                        <td>
                          <pre style={{ margin: 0 }}>{String(r.expected)}</pre>
                        </td>
                        <td>
                          <pre style={{ margin: 0 }}>{String(r.actual)}</pre>
                        </td>
                        <td>
                          {r.passed ? (
                            <span className="badge success">ok</span>
                          ) : (
                            <span className="badge hard">échec</span>
                          )}
                        </td>
                        <td>{r.timeMs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}
