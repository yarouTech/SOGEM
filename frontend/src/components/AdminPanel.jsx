import React, { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function AdminPanel({ content, setContent, apiOnline }) {
  const [adminKey, setAdminKey] = useState(() => localStorage.getItem('sogem-admin-key') || 'sogem-local-admin')
  const [draft, setDraft] = useState(JSON.stringify(content, null, 2))
  const [message, setMessage] = useState('')
  const [inquiries, setInquiries] = useState([])

  useEffect(() => setDraft(JSON.stringify(content, null, 2)), [content])

  async function save() {
    setMessage('')
    try {
      const parsed = JSON.parse(draft)
      localStorage.setItem('sogem-admin-key', adminKey)
      const result = await api.saveSite(parsed, adminKey)
      setContent(result.site)
      setMessage('Content saved.')
    } catch (err) {
      setMessage(err.message)
    }
  }

  async function loadInquiries() {
    setMessage('')
    try {
      localStorage.setItem('sogem-admin-key', adminKey)
      const result = await api.getInquiries(adminKey)
      setInquiries(result.inquiries)
    } catch (err) {
      setMessage(err.message)
    }
  }

  async function setStatus(id, status) {
    await api.updateInquiry(id, { status }, adminKey)
    await loadInquiries()
  }

  async function remove(id) {
    if (!window.confirm('Delete this inquiry?')) return
    await api.deleteInquiry(id, adminKey)
    await loadInquiries()
  }

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div><img src="/assets/logo-sogem.png" alt="SOGEM" /><span>Local admin</span></div>
        <a href="/">← Website</a>
      </header>
      <main className="admin-main">
        <section className="admin-card">
          <h1>SOGEM content editor</h1>
          <p>This route is intentionally not linked from the public website. Edit the JSON below, save it through FastAPI/PostgreSQL, then refresh the website.</p>
          {!apiOnline && <div className="admin-alert">Backend is offline. Start <code>backend/</code> first.</div>}
          <label className="admin-label">Admin key<input value={adminKey} onChange={(e) => setAdminKey(e.target.value)} /></label>
          <label className="admin-label">Site JSON<textarea className="json-editor" value={draft} onChange={(e) => setDraft(e.target.value)} spellCheck="false" /></label>
          <div className="admin-actions"><button className="admin-button" onClick={save}>Save content</button><button className="admin-button secondary" onClick={() => setDraft(JSON.stringify(content, null, 2))}>Reset editor</button></div>
          {message && <p className="admin-message">{message}</p>}
        </section>

        <section className="admin-card">
          <div className="admin-title-row"><div><h2>Quote requests</h2><p>Stored in PostgreSQL through the FastAPI backend.</p></div><button className="admin-button" onClick={loadInquiries}>Load requests</button></div>
          <div className="inquiry-list">
            {inquiries.length === 0 ? <p className="muted">No requests loaded.</p> : inquiries.map((item) => (
              <article className="inquiry" key={item.id}>
                <div className="inquiry-head"><strong>{item.name}</strong><span>{item.status}</span></div>
                <p>{item.phone}{item.email ? ` · ${item.email}` : ''}</p>
                <p>{item.projectType || 'Project'} — {item.message || 'No message'}</p>
                <small>{new Date(item.createdAt).toLocaleString()}</small>
                <div className="admin-actions"><button className="tiny-button" onClick={() => setStatus(item.id, 'contacted')}>Mark contacted</button><button className="tiny-button danger" onClick={() => remove(item.id)}>Delete</button></div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
