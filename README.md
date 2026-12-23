# PostulaFlow

Aplicación web interactiva para gestionar y analizar postulaciones laborales en roles de desarrollo **Frontend / Full-stack**. Incluye un tablero **Kanban con arrastrar y soltar**, una **vista de lista ordenable** y un **panel de analíticas en tiempo real** con gráficos SVG responsivos, persistencia local y exportación de datos.

> Construido con **React 19**, **TypeScript**, **Vite** y **Tailwind CSS v4** — pensado como proyecto de portafolio listo para desplegar en Vercel, Netlify o GitHub Pages.

## Características principales

- **Tablero Kanban interactivo:** 6 etapas (`Guardada`, `Postulada`, `Entrevista`, `Prueba técnica`, `Oferta` y `Descartada`) con *drag & drop* nativo (HTML5) y flechas `←` / `→` accesibles para móvil o teclado.
- **Vista de lista ordenable:** tabla responsiva en escritorio y tarjetas apiladas en móvil, con cambio de estado en línea y ordenamiento por empresa, prioridad, fecha o estado.
- **Analíticas en tiempo real:** embudo de conversión acumulado, distribución por estado (gráfico de barras), modalidad de trabajo (gráfico de dona) y ranking de tecnologías más pedidas (top 7).
- **CRUD completo:** modal nativo (`<dialog>`) para crear, editar y eliminar postulaciones con validación y confirmación en línea (sin `alert`/`confirm`).
- **Búsqueda y filtros combinables:** filtra al instante por empresa, rol, ubicación, notas, stack tecnológico, modalidad o prioridad.
- **Persistencia e intercambio de datos:** almacenamiento automático en `localStorage`, exportación a **CSV** (compatible con Excel/Sheets, con BOM UTF-8), respaldo e importación en **JSON** y botón para restaurar los datos de demostración.
- **Tema claro / oscuro:** conmutador manual con detección automática de la preferencia del sistema (`prefers-color-scheme`) y persistencia local.
- **Atajos de teclado:** `N` para crear una nueva postulación y `/` para enfocar el buscador.

## Stack tecnológico

- **UI:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vite.dev/)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/) con variables semánticas para modo claro/oscuro
- **Iconos:** [Lucide React](https://lucide.dev/)
- **Gráficos:** SVG inline dinámico (cero librerías pesadas)
- **Calidad:** TypeScript strict (`tsc -b`) y Oxlint

## Estructura del proyecto

```text
postulaflow/
├── public/
├── src/
│   ├── components/
│   │   ├── AnalyticsView.tsx   # Embudo, barras, dona y top tecnologías
│   │   ├── FilterBar.tsx       # Buscador y filtros por modalidad/prioridad
│   │   ├── Header.tsx          # Navegación, tema, menú de datos y CTA
│   │   ├── JobModal.tsx        # Modal CRUD con confirmación inline
│   │   ├── KanbanBoard.tsx     # Columnas con drag & drop y botones rápidos
│   │   ├── KpiStrip.tsx        # Tarjetas KPI en tiempo real
│   │   ├── ListView.tsx        # Tabla ordenable / vista móvil apilada
│   │   ├── PriorityBadge.tsx   # Indicador visual de prioridad
│   │   └── ToastContainer.tsx  # Notificaciones no bloqueantes
│   ├── data/
│   │   └── seed.ts             # Definición de columnas y datos de ejemplo
│   ├── hooks/
│   │   └── useJobStore.ts      # Estado global, CRUD, KPIs, tema y toasts
│   ├── types/
│   │   └── job.ts              # Tipos de dominio en TypeScript
│   ├── utils/
│   │   ├── export.ts           # Exportación CSV/JSON y parser seguro
│   │   ├── format.ts           # Fechas, colores determinísticos e IDs
│   │   └── storage.ts          # Persistencia en localStorage
│   ├── App.tsx                 # Composición principal y atajos de teclado
│   ├── index.css               # Tailwind v4 y tokens de diseño
│   └── main.tsx                # Punto de entrada
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Cómo ejecutarlo localmente

1. Clona el repositorio:

   ```bash
   git clone https://github.com/<tu-usuario>/postulaflow.git
   cd postulaflow
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Verifica tipos (`tsc -b`) y compila para producción en `dist/` |
| `npm run lint` | Ejecuta `oxlint` para revisar calidad de código |
| `npm run preview` | Previsualiza el build de producción localmente |

## Ideas para extenderlo

- Conectar un backend REST o Supabase/Firebase para sincronización en la nube y autenticación.
- Añadir recordatorios de entrevistas con exportación a calendario (`.ics`).
- Incorporar pruebas unitarias e integración con Vitest y React Testing Library.
- Añadir un historial de cambios / línea de tiempo por cada postulación.

## Licencia

MIT
