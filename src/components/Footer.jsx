export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Dube Mpumelelo. Built with React + Vite.</p>
      <div className="footer__socials">
        <a href="https://github.com/Mpumelelodube" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://x.com/dubem_codes" target="_blank" rel="noreferrer">
          X
        </a>
      </div>
    </footer>
  )
}


