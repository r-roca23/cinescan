// Pantalla de Inicio: presentación de la app y ejemplos.
import Button from '@/components/Button.jsx'
import MovieCard from '@/components/MovieCard.jsx'
import './HomePage.css'

// Datos de ejemplo. En la Actividad 2 vendrán del historial de búsquedas.
const EXAMPLES = [
  { title: 'Interstellar', year: 2014, type: 'Película' },
  { title: 'La casa de papel', year: 2017, type: 'Serie' },
  { title: 'El laberinto del fauno', year: 2006, type: 'Película' },
]

export default function HomePage() {
  return (
    <section className="page">
      <div className="home__hero">
        <h1 className="home__title">¿Qué película es esta?</h1>
        <p className="page__subtitle">
          Haz una foto a un póster, una carátula o la pantalla de la tele y CineScan te dirá qué
          título es, quién sale y dónde verlo.
        </p>
        <div className="home__actions">
          <Button to="/escanear">📷 Empezar a escanear</Button>
          <Button to="/acerca-de" variant="secondary">
            Cómo funciona
          </Button>
        </div>
      </div>

      <h2>Ejemplos de lo que reconoce</h2>
      <div className="home__grid">
        {EXAMPLES.map((movie) => (
          <MovieCard key={movie.title} {...movie} />
        ))}
      </div>
    </section>
  )
}
