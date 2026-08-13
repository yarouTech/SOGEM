import React, { useEffect, useRef, useState } from 'react'
import ContactModal from './ContactModal.jsx'

export default function Site({ content, apiOnline }) {
  const cursorRef = useRef(null)
  const progressRef = useRef(null)
  const navRef = useRef(null)
  const [contactOpen, setContactOpen] = useState(false)

  useEffect(() => {
    const nav = navRef.current
    const progress = progressRef.current
    const cursor = cursorRef.current

    const onScroll = () => {
      const y = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      nav?.classList.toggle('scrolled', y > 50)
      if (progress) progress.style.width = `${h > 0 ? (y / h) * 100 : 0}%`
      document.querySelectorAll('.parallax').forEach((el) => {
        const r = el.getBoundingClientRect()
        const shift = (r.top - window.innerHeight / 2) * -0.035
        el.style.transform = `scale(1.06) translateY(${shift}px)`
      })
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('in'))
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

    const finePointer = window.matchMedia('(pointer:fine)').matches
    const hoverEls = [...document.querySelectorAll('.hover, a, button')]
    const onMouseMove = (event) => {
      if (!cursor) return
      cursor.style.left = `${event.clientX}px`
      cursor.style.top = `${event.clientY}px`
    }
    const addHot = () => cursor?.classList.add('hot')
    const removeHot = () => cursor?.classList.remove('hot')

    if (finePointer) {
      window.addEventListener('mousemove', onMouseMove)
      hoverEls.forEach((el) => {
        el.addEventListener('mouseenter', addHot)
        el.addEventListener('mouseleave', removeHot)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouseMove)
      hoverEls.forEach((el) => {
        el.removeEventListener('mouseenter', addHot)
        el.removeEventListener('mouseleave', removeHot)
      })
      observer.disconnect()
    }
  }, [content])

  const openContact = (event) => {
    event?.preventDefault()
    setContactOpen(true)
  }

  const primary = content.projects.items || []
  const materials = content.materials.items || []

  return (
    <>
      <div className="noise" />
      <div className="progress" ref={progressRef} />
      <div className="cursor" ref={cursorRef} />
      {!apiOnline && <div className="dev-warning">Backend offline — frontend is showing fallback content.</div>}

      <nav className="nav" ref={navRef}>
        <a className="brand hover" href="#top" aria-label="SOGEM — Accueil">
          <img className="brand-logo brand-logo--light" src="/assets/logo-sogem-light.png" alt="SOGEM" />
          <img className="brand-logo brand-logo--dark" src="/assets/logo-sogem.png" alt="" aria-hidden="true" />
        </a>
        <div className="nav-links">
          <a href="#univers">{content.nav.univers}</a>
          <a href="#projects">{content.nav.projects}</a>
          <a href="#materials">{content.nav.materials}</a>
        </div>
        <a className="nav-cta hover" href="#contact" onClick={openContact}>{content.nav.cta}</a>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="hero-media"><img className="parallax" src="/assets/hero-house.jpg" alt="Façade contemporaine habillée de bois composite" /></div>
          <div className="hero-glow" />
          <div className="hero-content">
            <div>
              <div className="eyebrow"><i /> {content.hero.eyebrow}</div>
              <h1>
                <span className="hero-line"><span>{content.hero.titleLine1}</span></span>
                <span className="hero-line"><span>{content.hero.titleLine2} <em>{content.hero.titleEmphasis}</em></span></span>
              </h1>
            </div>
            <div className="hero-side">
              <p>{content.hero.description}</p>
              <div className="scroll-note"><span className="scroll-dot" />Découvrir</div>
            </div>
          </div>
        </section>

        <div className="marquee"><div className="marquee-track">
          <span>SOGEM <b>— façade</b></span><span>Bois <b>— intérieur</b></span><span>Composite <b>— extérieur</b></span><span>Texture <b>— détail</b></span>
          <span>SOGEM <b>— façade</b></span><span>Bois <b>— intérieur</b></span><span>Composite <b>— extérieur</b></span><span>Texture <b>— détail</b></span>
        </div></div>

        <section className="section" id="univers">
          <div className="section-head" data-reveal>
            <div className="kicker">{content.univers.kicker}</div>
            <h2>{content.univers.titleBefore} <em>{content.univers.titleEmphasis}</em> {content.univers.titleAfter}</h2>
          </div>
          <div className="lead-grid">
            <div className="lead-copy" data-reveal>
              <p>{content.univers.lead}</p>
              <p className="body">{content.univers.body}</p>
              <div className="pill-row">{(content.univers.pills || []).map((pill) => <span className="pill" key={pill}>{pill}</span>)}</div>
            </div>
            <div className="reel-wrap" data-reveal>
              <div className="reel-orbit" />
              <div className="reel-card hover"><video src="/assets/reel-exterior.mp4" autoPlay muted loop playsInline preload="metadata" /></div>
              <div className="reel-tag">Real spaces • Real texture</div>
            </div>
          </div>
        </section>

        <section className="section dark" id="projects">
          <div className="section-head" data-reveal>
            <div className="kicker">{content.projects.kicker}</div>
            <h2>{content.projects.titleBefore} <em>{content.projects.titleEmphasis}</em></h2>
          </div>
          <div className="project-grid">
            {primary[0] && <ProjectCard item={primary[0]} parallax />}
            <div className="stack">
              {primary.slice(1, 3).map((item) => <ProjectCard key={item.number} item={item} small />)}
            </div>
          </div>
        </section>

        <section className="section" id="materials">
          <div className="section-head" data-reveal>
            <div className="kicker">{content.materials.kicker}</div>
            <h2>{content.materials.titleBefore} <em>{content.materials.titleEmphasis}</em></h2>
          </div>
          <div className="materials" data-reveal>
            {materials.map((item) => (
              <article className="material hover" key={item.number}>
                <div className="top"><span>{item.number}</span><span>{item.tag}</span></div>
                <div className="sample"><img src={item.image} alt={item.title} /></div>
                <div><h3>{item.title}</h3><span className="arrow">↗</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="split-show">
          <div className="split-copy" data-reveal>
            <div><div className="kicker">{content.gesture.kicker}</div><h2>{content.gesture.titleLine1}<br /><em>{content.gesture.titleLine2}</em></h2></div>
            <p>{content.gesture.body}</p>
          </div>
          <div className="split-media">
            <img className="parallax" src="/assets/outdoor-ceiling.jpg" alt="Habillage extérieur contemporain" />
            <div className="video-float hover"><video src="/assets/reel-stairs.mp4" autoPlay muted loop playsInline preload="metadata" /></div>
            <div className="video-badge">Inspiration / 2026</div>
          </div>
        </section>

        <section className="section dark">
          <div className="section-head" data-reveal>
            <div className="kicker">{content.details.kicker}</div>
            <h2>{content.details.titleBefore} <em>{content.details.titleEmphasis}</em></h2>
          </div>
          <div className="project-grid">
            <div className="stack">
              <ProjectCard item={{ category: 'Sur-mesure', title: 'Élévation', image: '/assets/elevator.jpg' }} small hideNumber />
              <ProjectCard item={{ category: 'Contraste', title: 'Matière & lumière', image: '/assets/marble-wall.jpg' }} small hideNumber />
            </div>
            <ProjectCard item={{ category: 'Architecture extérieure', title: 'Une peau contemporaine', material: 'SOGEM', image: '/assets/hero-house-detail.jpg' }} parallax hideNumber />
          </div>
        </section>

        <section className="cta" id="contact">
          <div data-reveal>
            <p className="giant">{content.contact.titleLine1}<br /><em>{content.contact.titleLine2}</em></p>
            <div className="cta-row">
              <p>{content.contact.body}</p>
              <button className="round-btn hover" onClick={() => setContactOpen(true)}>{content.contact.button}</button>
            </div>
          </div>
          <div className="ghost-word">SOGEM</div>
        </section>
      </main>

      <footer>
        <div className="foot-brand"><img src="/assets/logo-sogem-light.png" alt="SOGEM" /></div>
        <div className="foot-side">Bois • Composite • Revêtements<br />Full-stack local development edition</div>
      </footer>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}

function ProjectCard({ item, small = false, parallax = false, hideNumber = false }) {
  return (
    <article className={`project-card ${small ? 'small' : ''} hover`} data-reveal>
      <img className={parallax ? 'parallax' : ''} src={item.image} alt={item.title} />
      {!hideNumber && item.number && <span className="num">{item.number}</span>}
      <div className="project-meta">
        <div><small>{item.category}</small><h3>{item.title}</h3></div>
        {item.material && <small>{item.material}</small>}
      </div>
    </article>
  )
}
