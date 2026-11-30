// Pantalla Escanear: elegir una imagen y verla en una vista previa.
// La cámara llega en la Actividad 2 y la identificación con IA en la Actividad 3.
import { useState } from 'react'
import Button from '@/components/Button.jsx'
import './ScanPage.css'

export default function ScanPage() {
  const [preview, setPreview] = useState(null)

  function handleFile(event) {
    const file = event.target.files[0]
    if (file) setPreview(URL.createObjectURL(file))
  }

  return (
    <section className="page">
      <h1>Escanear</h1>
      <p className="page__subtitle">
        Sube una imagen de la película o serie que quieres identificar.
      </p>

      <div className="scan__box">
        <label className="scan__upload">
          📁 Elegir imagen
          <input type="file" accept="image/*" onChange={handleFile} hidden />
        </label>
        <Button variant="secondary" disabled title="Disponible en la Actividad 2">
          📷 Hacer foto (próximamente)
        </Button>
      </div>

      {preview && <img className="scan__preview" src={preview} alt="Vista previa de la imagen" />}
    </section>
  )
}
