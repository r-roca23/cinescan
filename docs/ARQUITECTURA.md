# Arquitectura de CineScan

Qué hace cada archivo y cada carpeta del proyecto, y por qué está organizado así.

## 1. Árbol del proyecto

```
cinescan/
├── docs/
│   ├── ARQUITECTURA.md      → este documento
│   ├── IDEA_Y_STACK.md      → la idea de la app y el stack elegido
│   └── REGISTRO_IA.md       → cómo he usado la IA
├── public/
│   └── favicon.svg          → icono de la pestaña del navegador
├── src/
│   ├── main.jsx             → punto de entrada
│   ├── App.jsx              → cabecera + rutas de las pantallas
│   ├── index.css            → estilos globales de toda la app
│   ├── components/          → piezas que se reutilizan
│   │   ├── Header.jsx
│   │   ├── Button.jsx
│   │   └── MovieCard.jsx
│   └── pages/               → un archivo por pantalla
│       ├── HomePage.jsx
│       ├── ScanPage.jsx
│       └── AboutPage.jsx
├── .env.example             → plantilla de variables de entorno, sin claves reales
├── .gitignore               → lo que Git no debe subir
├── .oxlintrc.json           → reglas del linter
├── .prettierrc.json         → reglas del formateador
├── index.html               → la página HTML donde se monta React
├── package.json             → dependencias y scripts
├── package-lock.json        → versiones exactas de las dependencias
├── README.md                → qué es la app y cómo ejecutarla
└── vite.config.js           → configuración de Vite y alias @
```

**Lo que no se sube a GitHub** (está en `.gitignore`):

- `node_modules/`: las librerías que descarga `npm install`.
- `dist/`: la versión final que genera `npm run build`.
- `.env.local`: mis claves reales.

## 2. Archivos de la raíz

| Archivo             | Para qué sirve                                                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`      | Lista las librerías que usa el proyecto (React, React Router, Vite, Oxlint, Prettier) y los scripts como `npm run dev`.                |
| `package-lock.json` | Guarda la versión exacta de cada librería para que en otro ordenador se instale lo mismo. Lo crea npm solo y sí se sube a Git.         |
| `vite.config.js`    | Activa el plugin de React y crea el alias `@`, que apunta a `src`. Así escribo `@/components/Header.jsx` en vez de `../../components`. |
| `index.html`        | La única página HTML. Tiene un `<div id="root">` donde React pinta la app y carga `src/main.jsx`.                                      |
| `.oxlintrc.json`    | Configura Oxlint, el linter: revisa el código buscando errores, por ejemplo hooks de React mal usados. Se ejecuta con `npm run lint`.  |
| `.prettierrc.json`  | Configura Prettier, el formateador: sin punto y coma, comillas simples y líneas de 100 caracteres. Se ejecuta con `npm run format`.    |
| `.gitignore`        | Evita subir `node_modules`, `dist` y los archivos `.env` con claves. Deja subir `.env.example`.                                        |
| `.env.example`      | Dice qué variables hacen falta (clave de Gemini y token de TMDB) con valores de mentira. Se copia como `.env.local` y se rellena.      |
| `README.md`         | Explica la app y cómo instalarla y arrancarla en otro ordenador.                                                                       |

## 3. La carpeta `src`

| Archivo / carpeta | Para qué sirve                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `main.jsx`        | **Punto de entrada.** Es lo primero que se ejecuta: arranca React, activa las rutas con `BrowserRouter` y carga `index.css`.                         |
| `App.jsx`         | Pinta siempre el `Header` y debajo la pantalla que toca según la URL: `/`, `/escanear` o `/acerca-de`. Si la URL no existe, vuelve a `/`.            |
| `index.css`       | **Estilos globales.** Arriba están los colores, la fuente y los espacios como variables CSS. Si cambio un color ahí, cambia en toda la app.          |
| `components/`     | **Componentes reutilizables:** `Header` (nombre de la app y menú), `Button` (botón con el estilo de la app) y `MovieCard` (tarjeta de una película). |
| `pages/`          | **Una pantalla por archivo:** `HomePage` (inicio con ejemplos), `ScanPage` (subir una imagen y verla) y `AboutPage` (cómo funciona la app).          |

## 4. Por qué está organizado así

He organizado `src` **por capas**: las pantallas en `pages/` y las piezas reutilizables en `components/`.

- **Es la forma más simple para una app pequeña.** CineScan tiene 3 pantallas y 3 componentes. Separarlo por funcionalidades crearía carpetas con un solo archivo dentro.
- **Cada carpeta tiene una sola responsabilidad** (cohesión): en `pages/` solo hay pantallas y en `components/` solo hay piezas sueltas.
- **Bajo acoplamiento:** los componentes no saben nada de las pantallas. Puedo borrar una pantalla y el resto sigue funcionando.
- **Solo existen las carpetas que se usan.** Cuando en la Actividad 3 llame a Gemini y a TMDB, crearé una carpeta `services/` para ese código.

**Regla de dependencias:** `main.jsx → App.jsx → pages/ → components/`. Una pantalla puede usar componentes, pero un componente nunca importa una pantalla.

## 5. Scripts

| Script                 | Qué hace                                                     |
| ---------------------- | ------------------------------------------------------------ |
| `npm run dev`          | Arranca la app en http://localhost:5173 y recarga al guardar |
| `npm run build`        | Crea la versión final en `dist/`                             |
| `npm run preview`      | Abre la versión de `dist/` para probarla                     |
| `npm run lint`         | Revisa el código con Oxlint                                  |
| `npm run format`       | Ordena el formato del código con Prettier                    |
| `npm run format:check` | Comprueba el formato sin cambiar nada                        |

## 6. Revisión del código generado con IA

| Punto revisado                  | Qué encontré                                                                                                                                                                | Qué hice                                                                                                                                                      |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sobreingeniería**             | La primera versión tenía un CSS por componente, una carpeta por pantalla, nombres de clases largos, un `jsconfig.json` y tres librerías de depuración de Vite que no usaba. | Lo simplifiqué: un solo `index.css`, carpeta `pages/`, nombres de clases cortos y fuera las librerías y archivos que no hacían falta.                         |
| **Archivos de la plantilla**    | La plantilla de Vite traía logos, un contador de ejemplo y CSS de ejemplo.                                                                                                  | Los borré. No queda código de ejemplo.                                                                                                                        |
| **Secretos**                    | Las claves de Gemini y TMDB no pueden estar en el código ni en el navegador.                                                                                                | `.env.local` está en `.gitignore` y comprobé con `git status` que no se sube. Las claves no llevan `VITE_` delante para que Vite no las meta en el navegador. |
| **Formateador**                 | Al revisar el repositorio vi que `.prettierrc.json` no se había llegado a subir, así que `npm run format:check` fallaba.                                                    | Lo añadí y formateé todo el proyecto.                                                                                                                         |
| **Fronteras en `src`**          | Comprobé que ningún componente importa una pantalla y que las pantallas no se importan entre sí.                                                                            | Se cumple la regla de dependencias.                                                                                                                           |
| **Calidad**                     | `npm run lint` da 0 errores, `npm run format:check` pasa y `npm run build` funciona.                                                                                        | Correcto.                                                                                                                                                     |
| **Saber explicar cada archivo** | He repasado cada archivo y carpeta y están todos en las tablas de arriba.                                                                                                   | No hay ningún archivo que no sepa explicar.                                                                                                                   |
| **Errores de la IA**            | La IA dijo al principio que la plantilla usaba ESLint, pero trae Oxlint. También hubo fallos míos con Git (un `git init` en la carpeta equivocada).                         | Corregí la documentación y rehíce los commits antes de subirlos.                                                                                              |
