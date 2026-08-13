import React, { useEffect, useMemo, useState } from 'react'
import { api } from './api.js'
import { defaultContent } from './defaultContent.js'
import Site from './components/Site.jsx'
import AdminPanel from './components/AdminPanel.jsx'

function mergeContent(remote) {
  if (!remote || typeof remote !== 'object') return defaultContent
  return {
    ...defaultContent,
    ...remote,
    nav: { ...defaultContent.nav, ...(remote.nav || {}) },
    hero: { ...defaultContent.hero, ...(remote.hero || {}) },
    univers: { ...defaultContent.univers, ...(remote.univers || {}) },
    projects: { ...defaultContent.projects, ...(remote.projects || {}) },
    materials: { ...defaultContent.materials, ...(remote.materials || {}) },
    gesture: { ...defaultContent.gesture, ...(remote.gesture || {}) },
    details: { ...defaultContent.details, ...(remote.details || {}) },
    contact: { ...defaultContent.contact, ...(remote.contact || {}) }
  }
}

export default function App() {
  const isAdmin = useMemo(() => window.location.pathname.replace(/\/$/, '') === '/admin', [])
  const [content, setContent] = useState(defaultContent)
  const [apiOnline, setApiOnline] = useState(true)

  useEffect(() => {
    api.getSite()
      .then((data) => setContent(mergeContent(data.site)))
      .catch(() => setApiOnline(false))
  }, [])

  if (isAdmin) {
    return <AdminPanel content={content} setContent={setContent} apiOnline={apiOnline} />
  }

  return <Site content={content} apiOnline={apiOnline} />
}
