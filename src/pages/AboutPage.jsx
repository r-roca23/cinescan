// Pantalla con información sobre la app.
export default function AboutPage() {
  return (
    <section className="page">
      <h1>Acerca de CineScan</h1>
      <p className="subtitle">
        Proyecto de Programación Multimedia y Dispositivos Móviles (2.º DAM).
      </p>

      <h2>Cómo funciona</h2>
      <ol>
        <li>Haces una foto o subes una imagen.</li>
        <li>Una IA (Gemini, de Google) reconoce la película o serie.</li>
        <li>TMDB da el director, el reparto y las plataformas donde verla.</li>
      </ol>

      <h2>Tecnologías</h2>
      <p>React, Vite, React Router, Gemini y TMDB.</p>
    </section>
  )
}
