// Cabecera con el nombre de la app y el menú.
import { NavLink } from 'react-router'

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">
        🎬 CineScan
      </NavLink>
      <nav className="nav">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/escanear">Escanear</NavLink>
        <NavLink to="/acerca-de">Acerca de</NavLink>
      </nav>
    </header>
  )
}
