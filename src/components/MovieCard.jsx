// Tarjeta para mostrar una película o serie.
export default function MovieCard({ title, year, type }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>
        {type} · {year}
      </p>
    </div>
  )
}
