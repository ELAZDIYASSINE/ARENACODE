import { useState } from 'react'
import { endpoints } from '../api'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import Button from '../components/Button'

export default function Register(){
  const [username, setU] = useState('')
  const [email, setE] = useState('')
  const [password, setP] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setErr('')
    try {
      const { token } = await endpoints.register({ username, email, password })
      localStorage.setItem('token', token)
      nav('/me')
    } catch (e){ setErr(String(e.message || e)) }
  }

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <Card title="Create your account">
        <form onSubmit={onSubmit} className="stack">
          {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
          <div>
            <label className="label">Username</label>
            <input className="input" placeholder="your handle" value={username} onChange={e=>setU(e.target.value)} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input" placeholder="you@example.com" value={email} onChange={e=>setE(e.target.value)} />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" placeholder="••••••••" type="password" value={password} onChange={e=>setP(e.target.value)} />
          </div>
          <Button variant="primary">Create account</Button>
        </form>
      </Card>
    </div>
  )
}
