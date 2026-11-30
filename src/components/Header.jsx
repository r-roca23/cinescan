// Componente reutilizable: cabecera con el logo y el menú de navegación.
import { Link, NavLink } from 'react-router'
import './Header.css'

const LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/escanear', label: 'Escanear' },
  { to: '/acerca-de', label: 'Acerca de' },
]

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        🎬 CineScan
      </Link>
      <nav className="header__nav">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) => 'header__link' + (isActive ? ' header__link--active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
