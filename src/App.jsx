import { useCallback, useEffect, useState } from 'react'
import { testimonials, stats, contact, services, process, team } from './data'
import { useReveal, useCountUp } from './hooks'
import TestimonialCard from './components/TestimonialCard'
import VideoModal from './components/VideoModal'
import Icon from './components/Icon'
import Identicon from './components/Identicon'

function Stat({ value, suffix, label }) {
  const [ref, val] = useCountUp(value)
  return (
    <div className="stat reveal" ref={ref}>
      <strong>{val}{suffix}</strong>
      <span>{label}</span>
    </div>
  )
}

function SectionHead({ index, label, title, text }) {
  return (
    <div className="section-head reveal">
      <span className="label"><b>{index}</b> / {label}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

const terminal = [
  { t: 'cmd', text: 'digistra init --client "your-business"' },
  { t: 'ok', text: 'Problem understood' },
  { t: 'ok', text: 'Solution designed · proposal approved' },
  { t: 'ok', text: 'Built & tested' },
  { t: 'ok', text: 'Deployed — live in Sukkur' },
  { t: 'out', text: 'Client happy. Story recorded ▶' },
]

export default function App() {
  const [active, setActive] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const close = useCallback(() => setActive(null), [])
  useReveal()

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('digistra-theme', nextTheme)
    } catch {
      // The theme still switches when browser storage is unavailable.
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [featured, ...rest] = testimonials
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi DIGISTRA, I'd like to talk about a project for my business.")}`

  return (
    <>
      <div className="grid-bg" aria-hidden="true" />

      {/* NAV */}
      <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
        <div className="nav-inner">
          <a href="#top" className="logo"><img src="/logo.png" alt="" className="logo-img" />DIGISTRA</a>
          <nav>
            <a href="#stories">Stories</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#team">Team</a>
            <a href={wa} target="_blank" rel="noreferrer" className="btn btn-sm">Start a project</a>
            <button
              type="button"
              className="theme-toggle"
              aria-label="Dark theme"
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={toggleTheme}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={19} />
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero wrap">
          <div className="hero-text">
            <span className="status reveal"><i /> Available for new projects · Sukkur, PK</span>
            <h1 className="reveal">
              We build the software local businesses <span className="hl">run on.</span>
            </h1>
            <p className="lead reveal">
              DIGISTRA is a four-founder technology studio building websites, AI assistants and
              automation for small and medium businesses. Here’s what our clients have to say.
            </p>
            <div className="hero-cta reveal">
              <a href="#stories" className="btn">
                Watch client stories
                <svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </a>
              <a href="#services" className="btn btn-ghost">What we build</a>
            </div>
          </div>

          <div className="terminal reveal" style={{ '--d': '.25s' }}>
            <div className="term-bar">
              <span /><span /><span />
              <em>~/digistra</em>
            </div>
            <div className="term-body">
              {terminal.map((l, i) => (
                <div key={i} className={`term-line ${l.t}`} style={{ '--i': i }}>
                  {l.t === 'cmd' && <b>$ </b>}
                  {l.t === 'ok' && <b>✓ </b>}
                  {l.t === 'out' && <b>→ </b>}
                  {l.text}
                </div>
              ))}
              <span className="cursor" />
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...services, ...services].map((s, i) => (
              <span key={i}><b>●</b>{s.name}</span>
            ))}
          </div>
        </div>

        {/* 01 TESTIMONIALS */}
        <section id="stories" className="section wrap">
          <SectionHead
            index="01"
            label="Client stories"
            title={<>Real businesses. <span className="hl">Real results.</span></>}
            text="Every film is a real client explaining the problem they had and how our solution changed the way they work."
          />
          <TestimonialCard item={featured} index={0} onPlay={setActive} featured />
          <div className="cards">
            {rest.map((t, i) => (
              <TestimonialCard key={t.id} item={t} index={i + 1} onPlay={setActive} />
            ))}
          </div>
        </section>

        {/* 02 SERVICES */}
        <section id="services" className="section wrap">
          <SectionHead
            index="02"
            label="Services"
            title={<>One partner for your <span className="hl">whole stack.</span></>}
            text="Start with a website, add automation or an AI assistant later. We grow with your business instead of selling one-off projects."
          />
          <div className="services">
            {services.map((s, i) => (
              <div key={s.name} className="service-card reveal" style={{ '--d': `${(i % 4) * 70}ms` }}>
                <div className="service-top">
                  <span className="service-icon"><Icon name={s.icon} /></span>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 03 PROCESS */}
        <section id="process" className="section wrap">
          <SectionHead
            index="03"
            label="How we work"
            title={<>From first meeting to <span className="hl">live system.</span></>}
          />
          <ol className="process">
            {process.map((p, i) => (
              <li key={p.step} className="reveal" style={{ '--d': `${i * 90}ms` }}>
                <span className="mono">STEP {String(i + 1).padStart(2, '0')}</span>
                <h3>{p.step}</h3>
                <p>{p.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 TEAM */}
        <section id="team" className="section wrap">
          <SectionHead
            index="04"
            label="The team"
            title={<>Four founders. <span className="hl">Zero middlemen.</span></>}
            text="You talk directly to the people who design, build and support your system — online or face to face in Sukkur."
          />
          <div className="team">
            {team.map((m, i) => (
              <div key={m.name} className="member reveal" style={{ '--d': `${i * 90}ms` }}>
                <div className="member-photo">
                  {m.photo ? <img src={m.photo} alt={m.name} /> : <Identicon name={m.name} />}
                  <span className="handle">@{m.name.toLowerCase()}</span>
                </div>
                <div className="member-info">
                  <h3>{m.name}</h3>
                  <span className="role">{m.role}</span>
                  <ul>
                    {m.focus.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STATS */}
        <section className="wrap stats">
          {stats.map((s) => <Stat key={s.label} {...s} />)}
        </section>

        {/* CTA */}
        <section className="wrap">
          <div className="cta reveal">
            <span className="mono">$ digistra start --your-business</span>
            <h2>Your business could be the <span className="hl">next story.</span></h2>
            <p>Tell us what’s slowing your business down. We’ll suggest a practical, affordable solution in a free consultation.</p>
            <div className="hero-cta">
              <a href={wa} target="_blank" rel="noreferrer" className="btn">Message us on WhatsApp <Icon name="arrow" size={16} /></a>
              <a href={`mailto:${contact.email}`} className="btn btn-ghost">{contact.email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a href="#top" className="logo"><img src="/logo.png" alt="" className="logo-img" />DIGISTRA</a>
        <span className="mono">Technology partner for SMEs · {contact.city}</span>
        <span className="mono">© {new Date().getFullYear()} DIGISTRA</span>
      </footer>

      <VideoModal item={active} onClose={close} />
    </>
  )
}
