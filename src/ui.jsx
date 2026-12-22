const SAFE_HREF = /^(https?:\/\/|mailto:)[^\s"']*$/i

export function safeHref(href) {
  return typeof href === 'string' && SAFE_HREF.test(href.trim()) ? href.trim() : ''
}

export const Ext = ({ href, className, children, onClick }) => {
  const safe = safeHref(href)
  if (!safe) return <span className={className}>{children}</span>
  return (
    <a className={className} href={safe} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      {children}
    </a>
  )
}
