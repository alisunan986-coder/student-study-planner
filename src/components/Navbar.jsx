import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/study-planner', label: 'Study Planner' },
  { to: '/assignments', label: 'Assignments' },
  { to: '/exams', label: 'Exams' },
  { to: '/focus', label: 'Focus Mode' },
  { to: '/progress', label: 'Progress' },
  { to: '/settings', label: 'Settings' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // Close the menu when resizing to desktop.
  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 720) setIsOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="navbar">
      <div className="navbarInner container">
        <div className="navbarBrand">
          <span className="navbarLogo" aria-hidden="true">
            SLP
          </span>
          <span className="navbarTitle">Student Learning Planner</span>
        </div>

        <button
          className="navbarToggle"
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="primary-nav"
        >
          Menu
        </button>

        <nav
          id="primary-nav"
          className={`navbarNav ${isOpen ? 'isOpen' : ''}`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `navLink ${isActive ? 'isActive' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}


