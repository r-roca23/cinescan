// La cabecera siempre se ve. Debajo va la pantalla que toca según la URL.
import { Navigate, Route, Routes } from 'react-router'
import Header from '@/components/Header.jsx'
import HomePage from '@/pages/HomePage.jsx'
import ScanPage from '@/pages/ScanPage.jsx'
import AboutPage from '@/pages/AboutPage.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/escanear" element={<ScanPage />} />
          <Route path="/acerca-de" element={<AboutPage />} />
          {/* Si la URL no existe, vuelve al inicio */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  )
}
