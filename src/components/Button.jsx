// Botón con el estilo de la app. Se usa igual que un <button> normal.
export default function Button({ children, disabled, onClick }) {
  return (
    <button className="button" disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
