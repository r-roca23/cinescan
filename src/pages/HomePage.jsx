// Pantalla de inicio.
import { Link } from 'react-router'
import MovieCard from '@/components/MovieCard.jsx'

export default function HomePage() {
  return (
    <section className="page">
      <h1>¿Qué película es esta?</h1>
      <p className="subtitle">
        Haz una foto a un póster o a la tele y CineScan te dirá qué película o serie es, quién sale
        y dónde verla.
      </p>
      <Link to="/escanear" className="button">
        📷 Empezar a escanear
      </Link>

      <h2>Ejemplos</h2>
      <div className="grid">
        <MovieCard title="Interstellar" year={2014} type="Película" />
        <MovieCard title="La casa de papel" year={2017} type="Serie" />
        <MovieCard title="El laberinto del fauno" year={2006} type="Película" />
      </div>
    </section>
  )
}
