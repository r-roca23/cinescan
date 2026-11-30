// Estructura común de todas las pantallas: cabecera + pantalla actual.
import { Navigate, Route, Routes } from 'react-router'
import Header from '@/components/Header.jsx'
import HomePage from '@/features/home/HomePage.jsx'
import ScanPage from '@/features/scan/ScanPage.jsx'
import AboutPage from '@/features/about/AboutPage.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/escanear" element={<ScanPage />} />
          <Route path="/acerca-de" element={<AboutPage />} />
          {/* Cualquier otra ruta vuelve al inicio */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
