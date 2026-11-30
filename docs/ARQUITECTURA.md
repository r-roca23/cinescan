# Arquitectura del proyecto CineScan

Este documento explica la estructura del repositorio: qué hace cada archivo de la raíz y cada carpeta de `src/`, y por qué está organizado así.

## 1. Árbol del proyecto

```
cinescan/
├── docs/                      → documentación del proyecto
│   ├── ARQUITECTURA.md        → este documento
│   ├── IDEA_Y_STACK.md        → idea, público, stack y destino de publicación
│   └── REGISTRO_IA.md         → registro del uso de la IA
├── public/                    → archivos estáticos que se copian tal cual
│   └── favicon.svg            → icono de la pestaña del navegador
├── src/                       → código fuente de la aplicación
│   ├── main.jsx               → punto de entrada
│   ├── App.jsx                → estructura común y rutas
│   ├── styles/
│   │   └── theme.css          → tema global (colores, tipografía, espaciado)
│   ├── components/            → componentes reutilizables
│   │   ├── Header.jsx / .css
│   │   ├── Button.jsx / .css
│   │   └── MovieCard.jsx / .css
│   └── features/              → una carpeta por funcionalidad (pantalla)
│       ├── home/              → Inicio
│       ├── scan/              → Escanear
│       └── about/             → Acerca de
├── .env.example               → plantilla de variables de entorno (sin secretos)
├── .gitignore                 → archivos que Git no debe subir
├── .oxlintrc.json             → reglas del linter (Oxlint)
├── .prettierrc.json           → reglas del formateador (Prettier)
├── .prettierignore            → archivos que Prettier no formatea
├── index.html                 → página HTML base donde se monta React
├── jsconfig.json              → alias @/ para que VS Code entienda las rutas
├── package.json               → manifiesto: dependencias y scripts
├── package-lock.json          → lockfile: versiones exactas instaladas
├── README.md                  → descripción e instrucciones de instalación
└── vite.config.js             → configuración de Vite (plugin React y alias @/)
```

**Carpetas generadas (no se suben a Git):**

- `node_modules/`: las dependencias que instala `npm install`.
- `dist/`: la versión de producción que genera `npm run build`.
- `.env.local`: las variables reales de cada máquina.

Las tres están en `.gitignore`.

## 2. Archivos de la raíz

| Archivo             | Función                                                                                                                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`      | Manifiesto del proyecto: nombre, dependencias (`react`, `react-dom`, `react-router`), dependencias de desarrollo (`vite`, `oxlint`, `prettier`…) y scripts (`dev`, `build`, `preview`, `lint`, `format`, `format:check`). |
| `package-lock.json` | Guarda la versión exacta de cada dependencia, para que en cualquier máquina se instale lo mismo. Se versiona en Git.                                                                                                      |
| `vite.config.js`    | Configura Vite: activa el plugin de React y define el alias `@` → `src/`, para escribir `import Button from '@/components/Button.jsx'` en vez de rutas relativas largas.                                                  |
| `jsconfig.json`     | Repite el alias `@/` para que VS Code autocomplete las rutas y pueda saltar a los archivos.                                                                                                                               |
| `index.html`        | Única página HTML. Contiene `<div id="root">`, donde React dibuja la app, y carga `src/main.jsx`.                                                                                                                         |
| `.oxlintrc.json`    | Reglas del linter Oxlint, por ejemplo las reglas de los hooks de React. Se ejecuta con `npm run lint`.                                                                                                                    |
| `.prettierrc.json`  | Estilo del código: sin punto y coma, comillas simples y líneas de 100 caracteres como máximo. Se aplica con `npm run format`.                                                                                             |
| `.prettierignore`   | Excluye del formateo `dist`, `node_modules` y el lockfile.                                                                                                                                                                |
| `.gitignore`        | Evita subir dependencias, compilados, cachés y archivos de entorno con secretos (`.env`, `.env.local`…). Deja pasar `.env.example`.                                                                                       |
| `.env.example`      | Lista las variables de entorno que necesita el proyecto, con valores ficticios. Cada persona lo copia como `.env.local` y pone sus valores reales.                                                                        |
| `README.md`         | Explica qué es la app, el stack y cómo instalarla y ejecutarla en otra máquina.                                                                                                                                           |

## 3. Carpetas de `src/`

| Carpeta / archivo | Función                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `main.jsx`        | **Punto de entrada.** Monta React en `#root`, activa `StrictMode`, envuelve la app en `BrowserRouter` (configuración global de la navegación) y carga el tema global.                                                                                                                                                                                                                            |
| `App.jsx`         | Estructura común de todas las pantallas: la cabecera (`Header`) y la zona donde se muestra la pantalla actual según la ruta (`/`, `/escanear`, `/acerca-de`). Si la ruta no existe, redirige a Inicio.                                                                                                                                                                                           |
| `styles/`         | **Tema global.** `theme.css` define con variables CSS (`--color-…`, `--font-size-…`, `--space-…`) todos los colores, tamaños de letra y espaciados, más los estilos base. Ningún otro archivo escribe colores a mano: todos usan estas variables.                                                                                                                                                |
| `components/`     | **Componentes reutilizables**, que no dependen de ninguna pantalla concreta: <br>• `Header`: logo y menú de navegación, que marca la página activa. <br>• `Button`: botón con variantes `primary` y `secondary`; si recibe `to`, funciona como enlace. <br>• `MovieCard`: tarjeta de película o serie (póster, título, tipo y año). <br>Cada componente tiene al lado su propio `.css`.          |
| `features/`       | **Una carpeta por funcionalidad.** Cada una contiene su pantalla y sus estilos: <br>• `home/`: pantalla de Inicio con la presentación y los ejemplos. <br>• `scan/`: pantalla Escanear, para elegir una imagen y verla en una vista previa. Aquí irán la cámara (Actividad 2) y la identificación con IA (Actividad 3). <br>• `about/`: pantalla Acerca de, con cómo funciona y las tecnologías. |

## 4. Por qué `src/` está organizado por funcionalidad (_feature-based_)

Se ha elegido una organización **por funcionalidad** en lugar de **por capas** (`pages/`, `services/`, `hooks/`, `utils/`…) por estos motivos:

1. **Cohesión.** Todo lo de una funcionalidad está junto. Por ejemplo, cuando en las actividades 2 y 3 se añadan la cámara, el servicio que llama a la IA o el historial, irán dentro de `features/scan/` o de una nueva carpeta `features/history/`, sin repartirse por cinco carpetas distintas.
2. **Bajo acoplamiento.** Las pantallas (`features/`) solo dependen de `components/` y de `styles/`, nunca unas de otras. Así se puede cambiar o borrar una funcionalidad sin romper las demás.
3. **Crece bien.** Para añadir una pantalla nueva basta con crear una carpeta más dentro de `features/` y una línea en `App.jsx`.
4. **Sin carpetas vacías.** Solo existen las carpetas que se usan ahora. Las carpetas `services/` y `hooks/` se crearán dentro de cada funcionalidad cuando hagan falta, en la Actividad 2 o en la 3.

**Regla de dependencias:**

```
main.jsx → App.jsx → features/* → components/* → styles/theme.css
```

Un archivo solo puede importar hacia la derecha. Un componente de `components/` nunca importa nada de `features/`.

## 5. Scripts

| Script                 | Qué hace                                                               |
| ---------------------- | ---------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con recarga automática en http://localhost:5173 |
| `npm run build`        | Genera la versión de producción en `dist/`                             |
| `npm run preview`      | Sirve `dist/` en local para probarla                                   |
| `npm run lint`         | Revisa el código con Oxlint                                            |
| `npm run format`       | Formatea todo el proyecto con Prettier                                 |
| `npm run format:check` | Comprueba el formato sin cambiar nada                                  |

## 6. Revisión crítica del esqueleto generado con IA

Lista de revisión aplicada al proyecto generado con ayuda de la IA:

| Punto revisado                         | Resultado                                                                                                                                                                                                            | Conclusión / acción                                                                                                                                                                                                                                                                                        |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sobreingeniería**                    | La IA propuso al principio un prototipo con servidor Node.js propio y varias APIs, demasiado para la Actividad 1.                                                                                                    | Se descartó y se dejó solo lo que pide esta actividad. No se han añadido librerías de estado global, de UI ni TypeScript porque todavía no hacen falta. Solo hay 3 dependencias de producción.                                                                                                             |
| **Archivos sobrantes de la plantilla** | La plantilla de Vite traía logos, un contador de ejemplo, `App.css`, `index.css` e `icons.svg`.                                                                                                                      | Se borraron en un commit propio. No queda código de ejemplo.                                                                                                                                                                                                                                               |
| **Secretos**                           | Las claves de Claude y TMDB no pueden estar en el código ni en el navegador.                                                                                                                                         | `.env.local` está en `.gitignore` y se comprobó con `git status` que no se sube. `.env.example` solo lleva valores ficticios. Se documentó que las claves **no** pueden llevar el prefijo `VITE_`, porque Vite las metería en el JavaScript del navegador. En la Actividad 3 irán en funciones serverless. |
| **Fronteras en `src/`**                | Se comprobó que ningún componente importa nada de `features/` y que ninguna pantalla importa a otra.                                                                                                                 | Se cumple la regla de dependencias del apartado 4.                                                                                                                                                                                                                                                         |
| **Alias y rutas**                      | Las importaciones usan `@/`, sin rutas como `../../`.                                                                                                                                                                | El alias está configurado en Vite (`vite.config.js`) y en VS Code (`jsconfig.json`).                                                                                                                                                                                                                       |
| **Calidad**                            | `npm run lint` da 0 avisos y 0 errores, `npm run format:check` pasa y `npm run build` funciona.                                                                                                                      | Correcto.                                                                                                                                                                                                                                                                                                  |
| **Capacidad de explicar cada archivo** | Se ha revisado cada archivo y carpeta y se ha documentado en las tablas anteriores.                                                                                                                                  | No hay ningún archivo en el repositorio cuya función no se pueda explicar.                                                                                                                                                                                                                                 |
| **Errores de la IA detectados**        | La IA indicó al principio usar ESLint, pero la plantilla actual de Vite trae Oxlint. También hubo fallos al seguir los pasos: un `git init` en la carpeta equivocada y archivos copiados que no llegaron a copiarse. | Se corrigió la documentación. Los errores de Git se arreglaron rehaciendo los commits o con `git commit --amend` antes de hacer push.                                                                                                                                                                      |
