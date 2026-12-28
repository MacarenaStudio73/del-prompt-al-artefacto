# Del prompt al artefacto · Sesión 04

Aplicación web interactiva de apoyo para el taller práctico **Sesión 04 · Del prompt al artefacto** (programa AI Engineering · Unlearni).

Está diseñada para funcionar tanto en **Tu mesa (Taller)** (recorrido paso a paso con checklists bloqueantes, casos sintéticos del menú y copia en 1 clic) como en **Ejemplo resuelto (Comercial Sur)** (un caso sintético completo ya resuelto, con exploración libre).

## Funcionalidades principales

- **Selector de modo en barra superior:** **Tu mesa (Taller)**, que aparece primero y es el modo inicial, con checklist por paso y progreso guardado en `localStorage`; y **Ejemplo resuelto (Comercial Sur)**, con navegación libre. El enlace `?modo=ejemplo` abre directamente el ejemplo resuelto.
- **Temporizador de sala integrado:** presets de `10m`, `20m`, `40m` y `5m`, controles de inicio/pausa/reinicio e indicador ámbar cuando quedan menos de 2 minutos.
- **Recorrido lineal en 6 pasos:**
  1. Contexto y chequeo de mesa.
  2. Elección de caso (ejemplo resuelto de Comercial Sur, 4 casos sintéticos de respaldo o caso propio acotado).
  3. Prepara tu espacio de trabajo: explorador interactivo de archivos del kit y prompt creador de carpetas en 1 clic para Antigravity.
  4. Diseño del artefacto (Rule DoD, Skill o ambos), recordatorio de capas de datos y prompts pre-rellenados.
  5. Ciclo obligatorio de lectura crítica, auditoría contra el DoD, corrección y bitácora local de hallazgos.
  6. Tabla comparativa **Antigravity vs. Claude Code (App y CLI con VS Code)**, guía de presentación de 2 minutos y resumen copiable de la mesa.
- **Panel flotante de Preguntas frecuentes:** respuestas a las dudas típicas del taller y una referencia compacta de los comandos clave de Antigravity (`/grill-me`, `/plan`, `/diff`, `/learn`, `/btw`, `/context`, `/compact`, `/antigravity-guide` y `@` menciones).

## Desarrollo local

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Para generar el build de producción y previsualizarlo localmente:

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

El proyecto está configurado para desplegarse directamente en GitHub Pages:

- `vite.config.ts` utiliza `base: './'` para resolver rutas relativas de manera portátil.
- `.github/workflows/deploy-pages.yml` compila el proyecto en cada push a `main` y publica `./dist` mediante `actions/deploy-pages@v4`.
