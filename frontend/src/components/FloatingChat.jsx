import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { API_BASE, endpoints } from '../api'
import Button from './Button'

function getSocketBase(){
  return API_BASE.replace(/\/?api\/?$/, '')
}

export default function FloatingChat({ room = 'global:site' }){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [me, setMe] = useState(null)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(true)
  const socketRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    Promise.all([endpoints.me(), endpoints.listRoomMessages(room)])
      .then(([meRes, listRes]) => {
        if (!mounted) return
        setMe(meRes.user)
        setMessages(Array.isArray(listRes.items) ? listRes.items : [])
      })
      .catch(e => setErr(String(e.message||e)))
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [room])

  useEffect(() => {
    const url = getSocketBase()
    const socket = io(url, { transports:['websocket'], withCredentials: true })
    socketRef.current = socket
    socket.on('connect', () => {
      socket.emit('room:join', String(room))
    })
    socket.on('chat:created', (msg) => {
      if (msg.room !== room) return
      setMessages(prev => prev.some(m => String(m._id) === String(msg._id)) ? prev : [...prev, msg])
    })
    socket.on('chat:updated', (msg) => {
      setMessages(prev => prev.map(m => String(m._id) === String(msg._id) ? { ...m, content: msg.content, editedAt: msg.editedAt } : m))
    })
    socket.on('chat:deleted', ({ _id }) => {
      setMessages(prev => prev.filter(m => String(m._id) !== String(_id)))
    })
    return () => {
      try { socket.emit('room:leave', String(room)) } catch {}
      socket.disconnect()
    }
  }, [room])

  useEffect(() => {
    if (!open) return
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [open, messages.length])

  async function send(){
    try {
      setErr('')
      if (!text.trim()) return
      await endpoints.createMessage({ room, content: text.trim() })
      setText('')
    } catch (e) { setErr(String(e.message||e)) }
  }

  function startEdit(m){ setEditingId(m._id); setEditText(m.content) }
  function cancelEdit(){ setEditingId(null); setEditText('') }

  async function saveEdit(){
    if (!editingId || !editText.trim()) return
    const newText = editText.trim()
    // Optimistic
    const prevMessages = messages
    setMessages(prev => prev.map(m => String(m._id) === String(editingId) ? { ...m, content: newText, editedAt: new Date().toISOString() } : m))
    setEditingId(null); setEditText('')
    try {
      await endpoints.updateMessage(editingId, { content: newText })
    } catch (e) {
      setErr(String(e.message||e))
      // Revert on failure
      setMessages(prevMessages)
    }
  }

  async function remove(id){
    // Optimistic removal first
    const prevMessages = messages
    setMessages(prev => prev.filter(m => String(m._id) !== String(id)))
    try {
      await endpoints.deleteMessage(id)
    } catch (e) {
      setErr(String(e.message||e))
      // Revert on failure
      setMessages(prevMessages)
    }
  }

  function isMine(m){ return me && (String(m.user) === String(me.id)) }

  const widgetStyle = {
    position: 'fixed',
    right: 16,
    bottom: 16,
    zIndex: 1000,
    width: open ? 340 : 260,
  }

  return (
    <div style={widgetStyle}>
      <div className="card" style={{ boxShadow:'0 4px 16px rgba(0,0,0,0.5)' }}>
        <div className="card-header" style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <strong>Chat</strong>
          <Button variant="ghost" onClick={()=>setOpen(!open)}>{open? '−' : '+'}</Button>
        </div>
        {open && (
          <div className="card-body" style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {err && <div className="badge hard" style={{ alignSelf:'flex-start' }}>{err}</div>}
            <div style={{ height: 260, overflowY:'auto', border:'1px solid var(--muted)', borderRadius:8, padding:8, background:'#0b0e14' }}>
              {loading ? (
                <div>Chargement…</div>
              ) : (
                <div className="stack" style={{ gap:8 }}>
                  {messages.map(m => (
                    <div key={m._id} className="row" style={{ alignItems:'flex-start', gap:8 }}>
                      <div style={{ minWidth: 100 }}>
                        <span className="badge">{m.username || 'user'}</span>
                      </div>
                      <div style={{ flex:1 }}>
                        {editingId === m._id ? (
                          <div className="row" style={{ gap:8 }}>
                            <input className="input" value={editText} onChange={e=>setEditText(e.target.value)} />
                            <Button onClick={saveEdit} variant="primary">OK</Button>
                            <Button onClick={cancelEdit} variant="ghost">Annuler</Button>
                          </div>
                        ) : (
                          <div>
                            <div>{m.content}</div>
                            <div className="muted" style={{ fontSize:12 }}>
                              {new Date(m.createdAt).toLocaleString()} {m.editedAt ? '(modifié)' : ''}
                            </div>
                          </div>
                        )}
                      </div>
                      <div>
                        {isMine(m) && editingId !== m._id && (
                          <div className="row" style={{ gap:6 }}>
                            <Button onClick={()=>startEdit(m)} variant="ghost" aria-label="Modifier" title="Modifier">
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                            </Button>
                            <Button onClick={()=>remove(m._id)} variant="danger" aria-label="Supprimer" title="Supprimer">
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>
              )}
            </div>
            <div className="row" style={{ gap:8 }}>
              <input className="input" placeholder="Votre message…" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'){ e.preventDefault(); send() } }} />
              <Button onClick={send} variant="primary">Envoyer</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
