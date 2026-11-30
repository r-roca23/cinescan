// Pantalla Acerca de: qué es la app, cómo funciona y con qué está hecha.
const STEPS = [
  { icon: '📷', text: 'Haces una foto o subes una imagen.' },
  { icon: '🤖', text: 'Una IA (Claude, de Anthropic) reconoce la película o serie.' },
  { icon: '🎬', text: 'TMDB nos da el director, el reparto, el tráiler y las plataformas.' },
]

export default function AboutPage() {
  return (
    <section className="page">
      <h1>Acerca de CineScan</h1>
      <p className="page__subtitle">
        Proyecto del módulo Programación Multimedia y Dispositivos Móviles (2.º DAM).
      </p>

      <h2>Cómo funciona</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step.icon}>
            {step.icon} {step.text}
          </li>
        ))}
      </ol>

      <h2>Tecnologías</h2>
      <p>React + Vite · React Router · PWA · Claude API · TMDB</p>
    </section>
  )
}
