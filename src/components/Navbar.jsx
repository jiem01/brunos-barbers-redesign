import { useState } from 'react'
import NavLink from './NavLink.jsx'
import { siteMeta } from '../data/siteMeta.js'

function Navbar({ currentRoute }) {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <nav
      className="navbar navbar-expand-lg bg-dark border-bottom border-secondary-subtle sticky-top"
      data-bs-theme="dark"
    >
      <div className="container">
        <a className="navbar-brand fw-bold" href="#/" onClick={closeMenu}>
          {siteMeta.brandName}
        </a>

        <button
          type="button"
          className="navbar-toggler"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse${isOpen ? ' show' : ''}`}
          id="primary-navigation"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {siteMeta.navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <NavLink
                  to={link.to}
                  label={link.label}
                  currentRoute={currentRoute}
                  onClick={closeMenu}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
