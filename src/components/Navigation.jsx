const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Tech stack' },
  { href: '#contact', label: 'Contact' },
]

export function Navigation() {
  return (
    <header className="nav">
      <div className="nav__brand">
        <span className="nav__emoji">👋🏾</span>
        <div>
          <p className="nav__label">Dube Mpumelelo</p>
          <p className="nav__role">Full-stack engineer</p>
        </div>
      </div>
      <nav>
        <ul className="nav__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {/*<a*/}
      {/*  className="btn btn--ghost"*/}
      {/*  href="https://drive.google.com"*/}
      {/*  target="_blank"*/}
      {/*  rel="noreferrer"*/}
      {/*>*/}
      {/*  View résumé*/}
      {/*</a>*/}
        <a
            className="btn btn--ghost"
            target="_blank"
            rel="noreferrer"
        >
            View résumé
        </a>
    </header>
  )
}


