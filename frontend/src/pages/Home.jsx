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
            <div className="badge" style={{ marginBottom: 10 }}>Statut : {health === 'ok' ? <span className="badge success">en ligne</span> : 'vérification…'}</div>
            <h1 style={{ margin: '6px 0 10px', fontSize: 36 }}>Affrontez. Codez. Gagnez.</h1>
            <p style={{ opacity: .9, lineHeight: 1.7 }}>CodeArena est une plateforme de programmation en temps réel avec salons en direct, classements et exécution sécurisée. Rejoignez des salons publics ou créez des duels privés et grimpez au classement.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <a href="/challenges" className="btn primary">Parcourir les défis</a>
              <a href="/register" className="btn">Créer un compte</a>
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
        <Card title="Duels en direct">
          Affrontez des rivaux dans des salons en temps réel avec minuteurs synchronisés, chat et score en direct.
        </Card>
        <Card title="Sandbox sécurisée">
          Des environnements isolés avec limites de temps et de mémoire garantissent une exécution sûre et équitable.
        </Card>
        <Card title="Classement">
          Gagnez des points pour la justesse et la rapidité. Suivez votre progression à l'échelle globale.
        </Card>
      </div>

      <Card title="Liens développeur" right={<a href="http://localhost:4000/docs" target="_blank" rel="noreferrer" className="btn">Ouvrir Swagger</a>}>
        <div>Documentation Swagger disponible sur <code>http://localhost:4000/docs</code>.</div>
      </Card>
    </div>
  )
}
