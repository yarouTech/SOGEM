import React, { useState } from 'react'
import { api } from '../api.js'

const initial = { name: '', phone: '', email: '', projectType: '', message: '' }

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  if (!open) return null

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await api.createInquiry(form)
      setStatus('sent')
      setForm(initial)
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Fermer">×</button>
        <div className="kicker">Parlons de votre projet</div>
        <h2 id="contact-title">Demander un devis</h2>
        {status === 'sent' ? (
          <div className="success-message">
            <p>Merci. Votre demande a bien été enregistrée.</p>
            <button className="admin-button" onClick={onClose}>Fermer</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <label>Nom<input required name="name" value={form.name} onChange={update} /></label>
            <label>Téléphone<input required name="phone" value={form.phone} onChange={update} /></label>
            <label>Email<input type="email" name="email" value={form.email} onChange={update} /></label>
            <label>Type de projet
              <select name="projectType" value={form.projectType} onChange={update}>
                <option value="">Choisir</option>
                <option>Façade</option><option>Mur intérieur</option><option>Plafond</option><option>Pergola</option><option>Terrasse</option><option>Autre</option>
              </select>
            </label>
            <label className="form-wide">Message<textarea name="message" rows="5" value={form.message} onChange={update} /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="submit-button" disabled={status === 'sending'}>{status === 'sending' ? 'Envoi…' : 'Envoyer la demande ↗'}</button>
          </form>
        )}
      </div>
    </div>
  )
}
