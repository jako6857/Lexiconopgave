import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="site-header">
      <h1 className="brand-title">Lexiconline</h1>

      <nav className="top-nav" aria-label="Main navigation">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-link ${isActive ? 'nav-link-active' : ''}`
          }
          end
        >
          HOME
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `nav-link ${isActive ? 'nav-link-active' : ''}`
          }
        >
          ABOUT
        </NavLink>
        <a
          className="nav-link"
          href="https://dictionaryapi.dev/"
          target="_blank"
          rel="noreferrer"
        >
          API
        </a>
      </nav>
    </header>
  )
}

export default Navbar
