import { useState } from 'react'
import { endpoints } from '../api'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import Button from '../components/Button'

export default function Login(){
  const [usernameOrEmail, setU] = useState('')
  const [password, setP] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setErr('')
    try {
      const { token } = await endpoints.login({ usernameOrEmail, password })
      localStorage.setItem('token', token)
      nav('/me')
    } catch (e){ setErr(String(e.message || e)) }
  }

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <Card title="Bon retour">
        <form onSubmit={onSubmit} className="stack">
          {err && <div className="badge hard" style={{ display:'inline-block' }}>{err}</div>}
          <div>
            <label className="label">Nom d'utilisateur ou e-mail</label>
            <input className="input" placeholder="vous@exemple.com" value={usernameOrEmail} onChange={e=>setU(e.target.value)} />
          </div>
          <div>
            <label className="label">Mot de passe</label>
            <input className="input" placeholder="••••••••" type="password" value={password} onChange={e=>setP(e.target.value)} />
          </div>
          <Button variant="primary">Connexion</Button>
        </form>
      </Card>
    </div>
  )
}
