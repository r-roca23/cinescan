// Componente reutilizable: tarjeta de una película o serie.
// Si no hay póster, muestra un recuadro con el emoji del tipo de título.
import './MovieCard.css'

export default function MovieCard({ title, year, type = 'Película', poster }) {
  return (
    <article className="movie-card">
      {poster ? (
        <img className="movie-card__poster" src={poster} alt={`Póster de ${title}`} />
      ) : (
        <div className="movie-card__poster movie-card__poster--empty">
          {type === 'Serie' ? '📺' : '🎞️'}
        </div>
      )}
      <div className="movie-card__info">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {type} · {year}
        </p>
      </div>
    </article>
  )
}
