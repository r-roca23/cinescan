# Fase 1 – Idea de la aplicación y elección del stack

## 1. Idea de la aplicación

**Nombre provisional:** CineScan – Detector de películas y series

**Descripción breve:** aplicación web instalable (PWA) en la que el usuario sube una imagen o hace una foto con la cámara del dispositivo (a un póster, una carátula, la pantalla de la tele o un fotograma) y la aplicación identifica de qué película o serie se trata. Después muestra su ficha: director, reparto principal, sinopsis, tráiler y plataformas donde se puede ver en España.

### Público objetivo

- Personas aficionadas al cine y las series sin ningun rango de edad de años que usan el móvil a diario.
- Quien ve un trozo de una película en un bar, en redes sociales o en casa de un amigo y no sabe cuál es y luego se queda con la intriga pensando en que pelicula era .
- Quien tiene varias plataformas contratadas y quiere saber rápido en cuál está un título.

### Problema que resuelve

Identificar una película o serie a partir de una imagen exige hoy buscar a mano en Google con descripciones vagas («película de un astronauta en un planeta de agua…»). Después hay que consultar otra web para el reparto y otra para saber en qué plataforma está. CineScan lo junta todo en un solo paso: **foto → título → ficha → dónde verla**.

### Contenido multimedia que gestionará

| Tipo                 | Uso en la app                                                                  |
| -------------------- | ------------------------------------------------------------------------------ |
| **Imagen (entrada)** | Foto tomada con la cámara del navegador o imagen subida desde la galería       |
| **Imagen (salida)**  | Póster de la película o serie, fotos de los actores y logos de las plataformas |
| **Vídeo**            | Tráiler oficial reproducible dentro de la ficha                                |

## 2. Stack tecnológico elegido

**Web / PWA con React + Vite (JavaScript)**, con React Router para la navegación y `vite-plugin-pwa` para hacerla instalable.

### Justificación

- **La cámara se usa desde el navegador.** La API `getUserMedia` y `<input type="file" accept="image/*" capture>` funcionan en móvil y en escritorio sin necesidad de una app nativa.
- **Una sola base de código** sirve para móvil, tablet y PC. Como PWA, se puede instalar en la pantalla de inicio igual que una app.
- **Vite** arranca y recarga muy rápido. Además ofrece variables de entorno (`.env`), alias de rutas (`@/` → `src/`) y build de producción sin configuración extra, que es justo lo que piden las fases 3 y 4.
- **React** permite dividir la interfaz en componentes reutilizables (cabecera, tarjeta de película, botón…) y tiene la comunidad más grande, así que es fácil encontrar documentación.
- **Las APIs externas** (Gemini y TMDB) se consumen por HTTP, así que encajan bien en una app web.
- **Alternativas descartadas:**
  - Flutter o Kotlin: obligarían a aprender Dart o Kotlin y a publicar en tiendas de apps, lo que es más lento para este proyecto.
  - Ionic/Capacitor: añade una capa nativa que esta app no necesita.

### Herramientas

-JavaScript: Toda la lógica de la app, es el lenguaje de la web y lo entiende cualquier navegador. Elegí JavaScript y no TypeScript para no añadir complejidad en un proyecto pequeño.

- Editor: Visual Studio Code
- Control de versiones: Git + GitHub
- Calidad de código: Oxlint (viene con la plantilla oficial de Vite); el formateador se añadirá en la Fase 3
- Gestor de paquetes: npm
  -JSX: Permite escribir algo parecido a HTML dentro de JavaScript, así cada componente se lee fácil.
  -React 19: Es la libreria mas usada para interfaces web y tiene mucha documentacion
  -Node.js + npm: Instalar librerías y ejecutar los scripts npm viene con Node.js y es el gestor de paquetes más usado.
  -Prettier: Deja todo el codigo en el mismo estilo
  -Gemini + TMDB: Para reconocer la pelicula ya que los dos tienen plan gratuito

## 3. Destino de publicación (Actividad 4)

**URL pública** desplegada en **Vercel** (plan gratuito), conectada al repositorio de GitHub para que cada `push` publique la nueva versión.

Además, Vercel permite crear **funciones serverless** (carpeta `api/`). Ahí se guardarán las claves de Gemini y TMDB como variables de entorno del servidor, de forma que **nunca lleguen al navegador**. Así se cumple el requisito de no exponer secretos.
