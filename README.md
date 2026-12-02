# 🎬 CineScan – Detector de películas y series

CineScan es una aplicación web instalable (PWA). Haces una foto o subes una imagen de una película o serie (un póster, una carátula, la pantalla de la tele o un fotograma) y la app te dice qué título es. Además muestra el director, el reparto principal, el tráiler y las plataformas donde verla en España.

> Proyecto del módulo **Programación Multimedia y Dispositivos Móviles (PMDM)**, 2.º DAM.
> Estado actual: **Actividad 1**. Estructura base y navegación entre las pantallas Inicio, Escanear y Acerca de.

## Stack tecnológico

| Parte                            | Tecnología                                                                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Interfaz                         | React 19 + JavaScript                                                                                       |
| Navegación                       | React Router                                                                                                |
| Bundler / servidor de desarrollo | Vite                                                                                                        |
| Calidad de código                | Oxlint (linter) + Prettier (formateador)                                                                    |
| Control de versiones             | Git + GitHub                                                                                                |
| Publicación prevista             | Vercel (URL pública), Actividad 4                                                                           |
| APIs previstas                   | Gemini (Google, plan gratuito) para identificar la imagen y TMDB para los datos de la película. Actividad 3 |

La justificación completa está en [`docs/IDEA_Y_STACK.md`](docs/IDEA_Y_STACK.md).

## Requisitos

- [Node.js](https://nodejs.org) 20.19 o superior (se recomienda la versión LTS)
- npm (viene con Node.js)
- Git

## Instalación y ejecución en otra máquina

```bash
# 1. Clonar el repositorio
git clone https://github.com/r-roca23/cinescan.git
cd cinescan

# 2. Instalar las dependencias
npm install

# 3. (Opcional) Crear tu archivo de entorno
cp .env.example .env.local

# 4. Arrancar en modo desarrollo
npm run dev
```

Abre en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Scripts disponibles

| Comando                | Qué hace                                                 |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Arranca el servidor de desarrollo con recarga automática |
| `npm run build`        | Genera la versión de producción en la carpeta `dist/`    |
| `npm run preview`      | Sirve la versión de producción para probarla en local    |
| `npm run lint`         | Revisa el código con Oxlint                              |
| `npm run format`       | Formatea el código con Prettier                          |
| `npm run format:check` | Comprueba el formato sin cambiar nada                    |

## Documentación

- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md): estructura del proyecto y función de cada archivo y carpeta
- [`docs/IDEA_Y_STACK.md`](docs/IDEA_Y_STACK.md): idea, público objetivo, stack y destino de publicación
- [`docs/REGISTRO_IA.md`](docs/REGISTRO_IA.md): registro del uso de la IA durante el desarrollo
