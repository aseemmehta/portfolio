import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, Navigate, Routes, Route, Link, useLocation } from 'react-router-dom'
import { profile, stack, experience, recommendations, journey, sde, ai, certs, core } from './data.js'
import { projects, CATEGORIES, getProject } from './data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectDetail from './ProjectDetail.jsx'
import { Ext, safeHref } from './ui.jsx'
import Consent from './components/Consent.jsx'
import HeroScene from './components/HeroScene.jsx'
import {
  analyticsConfigured,
  initAnalytics,
  trackEvent,
  trackPageView,
} from './lib/analytics.js'

const Topics = ({ items }) => <div className="topics">{items.map(([h, t, list, to]) => <section key={h}><h3>{h}</h3><p>{t}</p>{list && <ul>{list.map(([n, d]) => <li key={n}><b>{n}</b>: {d}</li>)}</ul>}{to && <p className="more"><Link to={to[1]}>{to[0]}</Link></p>}</section>)}</div>
const GROUP_TITLES = { 'Academic / Capstone': 'Academic / Capstone Project' }
const Group = ({ category }) => <><h2>{GROUP_TITLES[category] || category}</h2><div className="grid">{projects.filter(p => p.category === category).map(p => <ProjectCard key={p.slug} p={p} />)}</div></>
const Page = ({ title, children }) => <section className="pg"><h1 className="ph">{title}</h1>{children}</section>

const Sun = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
const Moon = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>

const links = [['/', 'Home'], ['/journey', 'My Journey'], ['/sde', 'SDE'], ['/ai', 'AI'], ['/projects', 'Projects'], ['/certifications', 'Certifications']]
function Nav() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const [pill, setPill] = useState(null)
  useLayoutEffect(() => {
    const move = () => {
      const a = ref.current && ref.current.querySelector('a.active')
      setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : null)
    }
    move()
    window.addEventListener('resize', move)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(move)
    return () => window.removeEventListener('resize', move)
  }, [pathname])
  return (<nav ref={ref}>
    {pill && <span className="pill" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
    {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
  </nav>)
}

const REVEAL = '.route .hero > *, .route .pg > :not(.split), .route .card, .route .job, .route blockquote, .route .side, .route h2, .route .topics section'
function useReveal(key) {
  useEffect(() => {
    const els = [...document.querySelectorAll(REVEAL)]
    els.forEach(el => {
      const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
      el.style.setProperty('--d', Math.min(Math.max(i, 0), 6) * 80 + 'ms')
      el.classList.add('rv')
    })
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' })
    els.forEach(el => io.observe(el))
    return () => {
      io.disconnect()
      els.forEach(el => {
        el.classList.remove('rv', 'in')
        el.style.removeProperty('--d')
      })
    }
  }, [key])
}

const THEME_KEY = 'theme' // shared with the other apps on aseemmehta.github.io
const systemTheme = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
const storedTheme = () => { try { const t = localStorage.getItem(THEME_KEY); return t === 'light' || t === 'dark' ? t : null } catch { return null } }

function useTheme() {
  const [t, setT] = useState(() => storedTheme() || (document.documentElement.dataset.theme === 'dark' ? 'dark' : systemTheme()))
  useEffect(() => { document.documentElement.dataset.theme = t }, [t])
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== THEME_KEY) return
      setT(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : systemTheme())
    }
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null
    const onSystem = (e) => { if (!storedTheme()) setT(e.matches ? 'dark' : 'light') }
    window.addEventListener('storage', onStorage)
    if (mq && mq.addEventListener) mq.addEventListener('change', onSystem)
    return () => {
      window.removeEventListener('storage', onStorage)
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onSystem)
    }
  }, [])
  const toggle = () => {
    const next = t === 'dark' ? 'light' : 'dark'
    setT(next)
    try { localStorage.setItem(THEME_KEY, next) } catch {}
  }
  return [t, toggle]
}

function useTools() {
  const [tools, setTools] = useState([])
  useEffect(() => {
    let alive = true
    fetch('./tools.json')
      .then(r => { if (!r.ok) throw new Error('tools.json unavailable'); return r.json() })
      .then(data => {
        const list = Array.isArray(data && data.tools) ? data.tools : []
        const clean = list.map(item => {
          const url = safeHref(item && item.url)
          if (!url) return null
          try {
            const u = new URL(url)
            if (u.protocol !== 'https:' || u.hostname !== 'aseemmehta.github.io') return null
          } catch { return null }
          const label = typeof item.label === 'string' ? item.label.trim() : ''
          const description = typeof item.description === 'string' ? item.description.trim() : ''
          return label ? { label, url, description } : null
        }).filter(Boolean)
        if (alive) setTools(clean)
      })
      .catch(() => { if (alive) setTools([]) })
    return () => { alive = false }
  }, [])
  return tools
}

function ToolsMenu({ tools }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const onPointer = (e) => { if (!ref.current || !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current && ref.current.querySelector('.tools-btn').focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  if (!tools.length) return null
  return (<div className="tools" ref={ref}>
    <button type="button" className="tools-btn" aria-expanded={open} aria-controls="tools-menu" onClick={() => setOpen(v => !v)}>
      Tools<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div className="tools-menu" id="tools-menu" hidden={!open}>
      <p className="tools-label">Other sites</p>
      {tools.map(t => <a key={t.url} href={t.url} target="_blank" rel="noopener noreferrer" onClick={() => { setOpen(false); trackEvent('outbound_tool_click', { label: t.label, href: t.url }) }}>
        <span className="tools-name">{t.label}</span>
        {t.description && <small className="tools-desc">{t.description}</small>}
      </a>)}
    </div>
  </div>)
}

function isSubstackUrl(href) {
  const safe = safeHref(href)
  if (!safe) return false
  try {
    const url = new URL(safe)
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'substack.com' || url.hostname.endsWith('.substack.com'))
    )
  } catch {
    return false
  }
}

function Home() {
  const stage = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => { raf = 0; if (stage.current) stage.current.style.setProperty('--p', Math.min(Math.max(window.scrollY / 700, 0), 1).toFixed(3)) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', onScroll, { passive: true })
    tick()
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])
  return (<>
    <header className="hero">
      <div className="stage" ref={stage}><HeroScene /></div>
      <p className="eyebrow">{profile.title}</p>
      <h1>{profile.heading}</h1>
      <p className="intro">{profile.intro}</p>
    </header>
    <div className="split">
      <div>
        <section><h2>Production experience</h2>{experience.map(e => <div className="job" key={e.org}><h3>{e.role}, {e.org}</h3><small>{e.when}</small><ul>{e.points.map(x => <li key={x}>{x}</li>)}</ul></div>)}</section>
        <section><h2>Testimonials</h2><div className="quotes">{recommendations.filter(r => r.featured).map(r => <blockquote key={r.who}>{r.quote}<cite>{r.who}, {r.role}</cite></blockquote>)}</div>{safeHref(profile.recsUrl) && <p className="morelink"><Ext className="more" href={profile.recsUrl}>Read all recommendations on LinkedIn</Ext></p>}</section>
      </div>
      <aside>
        <div className="side"><h3>Core stack</h3><p className="chips">{core.map(c => <span key={c}>{c}</span>)}</p><Link to="/journey">The full stack and my journey</Link></div>
        <div className="side"><h3>Say hello</h3><p>LinkedIn is the best way to reach me. I also write on Substack.</p><div className="cta">{safeHref(profile.linkedin) && <Ext className="btn sm" href={profile.linkedin}>LinkedIn</Ext>}{safeHref(profile.substack) && <Ext className="btn sm" href={profile.substack}>Substack</Ext>}</div></div>
      </aside>
    </div>
    <section><h2>Featured projects</h2><div className="grid feat">{projects.filter(p => p.featured).slice(0, 4).map(p => <ProjectCard key={p.slug} p={p} />)}</div></section>
  </>)
}

function Journey() {
  return (<Page title="My Journey">
    <div className="split">
      <div>
        <p className="intro">My journey in tech started with a family Pentium II PC, taking it apart, partitioning drives, reinstalling operating systems, and building early webpages just to see how things worked. That same curiosity has shaped every stop since: spotting pain points and automating them away, pushing hard through an MS in Computer Science spanning both software engineering and data science, and building production systems from scratch across my internship and backend roles. At every stage, the goal has been the same: keep upskilling, stay close to the engineering, and leave systems stronger than I found them.</p>
        <section><h2>My path</h2><ol className="timeline">{journey.map(j => <li className={'mile' + (j.now ? ' now' : '')} key={j.when + j.org}><div className="card"><span className="when">{j.when}</span><h3>{j.org}</h3>{j.role && <p className="role">{j.role}</p>}<p>{j.text}</p></div></li>)}</ol></section>
      </div>
      <aside>
        <div className="side stack"><h3>The full tech stack</h3>{Object.entries(stack).map(([k, v]) => <div key={k}><h4>{k}</h4><p className="chips">{v.map(x => <span key={x}>{x}</span>)}</p></div>)}</div>
      </aside>
    </div>
  </Page>)
}

const PAGE_TITLES = {
  '/journey': 'My Journey',
  '/sde': 'Software development',
  '/ai': 'Data science and machine learning',
  '/projects': 'Projects',
  '/certifications': 'Certifications',
}
function titleFor(pathname) {
  const m = pathname.match(/^\/projects\/([^/]+)/)
  const label = m ? getProject(m[1])?.title : PAGE_TITLES[pathname]
  return label ? label + ' | ' + profile.name : profile.name + ' | Software Engineer'
}

export default function App() {
  const [theme, toggle] = useTheme()
  const tools = useTools()
  const { pathname } = useLocation()
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    initAnalytics()
  }, [])

  const lastPath = useRef(null)
  useEffect(() => {
    document.title = titleFor(pathname)
    window.scrollTo(0, 0)
    setMenuOpen(false)
    // After a route change (not the first load), move focus to the page heading so
    // screen readers announce the new page and keyboard users start at the top.
    if (lastPath.current !== null && lastPath.current !== pathname) {
      const h1 = document.querySelector('main h1')
      if (h1) {
        h1.setAttribute('tabindex', '-1')
        h1.focus({ preventScroll: true })
      }
    }
    lastPath.current = pathname
    trackPageView(pathname)
  }, [pathname])

  useReveal(pathname)

  const handlePageClick = (e) => {
    const a = e.target.closest('a')
    if (!a) return
    const href = a.getAttribute('href') || ''
    if (isSubstackUrl(href)) {
      const location = a.closest('aside') ? 'say_hello' : a.closest('.detail') ? 'story_footer' : 'card'
      trackEvent('outbound_substack_click', { location })
    } else if (href.startsWith('#/projects/')) {
      const slug = href.slice('#/projects/'.length).split(/[?#]/)[0]
      if (slug) trackEvent('open_case_study', { slug })
    }
  }

  const initials = profile.name.split(' ').map(w => w[0]).join('')
  return (<>
    <header className="bar"><div className={`dock${menuOpen ? ' menu-open' : ''}`}>
      <div className="brand-row">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}><span className="mono">{initials}</span><span className="nm">{profile.name}</span></Link>
        <button type="button" className="menu-btn" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="topbar-menu" onClick={() => setMenuOpen(v => !v)}>
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>
      <div className="topbar-menu" id="topbar-menu">
        <Nav />
        <div className="top-actions">
          <ToolsMenu tools={tools} />
          <button className="tog" onClick={() => { toggle(); }} aria-label="Switch between light and dark theme">{theme === 'light' ? <Moon /> : <Sun />}</button>
          {safeHref(profile.github) && <Ext className="btn sm ghost" href={profile.github} onClick={() => setMenuOpen(false)}>GitHub</Ext>}
          {safeHref(profile.linkedin) && <Ext className="btn sm" href={profile.linkedin} onClick={() => setMenuOpen(false)}>LinkedIn</Ext>}
        </div>
      </div>
    </div></header>
    <div className="page" onClick={handlePageClick}>
      <main key={pathname} className="route"><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/about" element={<Navigate to="/journey" replace />} />
        <Route path="/sde" element={<Page title="Software development"><Topics items={sde} /></Page>} />
        <Route path="/ai" element={<Page title="Data science and machine learning"><div className="grid feat"><ProjectCard p={getProject('agentic-workflow')} /></div><Topics items={ai} /></Page>} />
        <Route path="/projects" element={<Page title="Projects">{CATEGORIES.map(c => <Group key={c} category={c} />)}</Page>} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/certifications" element={<Page title="Certifications"><div className="grid g2">{certs.map(c => <article className="card" key={c.name}><h3>{c.name}</h3><p>{c.issuer}{c.when ? ', ' + c.when : ''}</p>{safeHref(c.link) ? <Ext href={c.link}>Verify credential</Ext> : null}</article>)}</div></Page>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes></main>
      {analyticsConfigured && (
        <footer>
          <p>
            <button type="button" className="footer-link" onClick={() => setPrivacyOpen(true)}>
              Analytics
            </button>
          </p>
        </footer>
      )}
    </div>
    <Consent open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
  </>)
}