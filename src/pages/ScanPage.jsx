// Pantalla para elegir una imagen y verla.
// La cámara y la IA se añadirán en las siguientes actividades.
import { useState } from 'react'
import Button from '@/components/Button.jsx'

export default function ScanPage() {
  const [image, setImage] = useState(null)

  function handleFile(event) {
    const file = event.target.files[0]
    if (file) {
      setImage(URL.createObjectURL(file))
    }
  }

  return (
    <section className="page">
      <h1>Escanear</h1>
      <p className="subtitle">Sube una imagen de la película o serie que quieres buscar.</p>

      <div className="upload-box">
        <input type="file" accept="image/*" onChange={handleFile} />
        <Button disabled>📷 Hacer foto (próximamente)</Button>
      </div>

      {image && <img className="preview" src={image} alt="Imagen elegida" />}
    </section>
  )
}
