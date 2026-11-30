// Componente reutilizable: botón con dos variantes (primary / secondary).
// Si recibe "to", se comporta como un enlace de navegación.
import { Link } from 'react-router'
import './Button.css'

export default function Button({ children, variant = 'primary', to, ...props }) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}
