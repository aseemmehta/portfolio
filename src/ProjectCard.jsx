import { Link } from 'react-router-dom'
import { Ext, safeHref } from './ui.jsx'

// Compact teaser: eyebrow, title, optional tagline, 1-2 line summary, stack pills, button to the detail page.
// Optional p.externalLink adds a secondary ghost button that opens in a new tab.
export default function ProjectCard({ p }) {
  return (<article className="card teaser">
    <p className="eyebrow">{p.eyebrow}</p>
    <h3>{p.title}</h3>
    {p.tagline && <p className="tagline">{p.tagline}</p>}
    <p className="sum">{p.summary}</p>
    <p className="chips">{p.cardTags.map(t => <span key={t}>{t}</span>)}</p>
    <div className="acts">
      <Link className="btn sm" to={'/projects/' + p.slug}>{p.cta}</Link>
      {safeHref(p.externalLink?.href) && <Ext className="btn sm ghost" href={p.externalLink.href}>{p.externalLink.label}</Ext>}
    </div>
  </article>)
}
