# mi_app_de_disenio

Mini sistema de diseño (Next.js + Tailwind v4)

Este repositorio contiene un conjunto de componentes estilizados con Tailwind CSS v4, en TypeScript, pensados como mini sistema de diseño para un proyecto Next.js.

## Componentes incluidos

Lista principal de componentes implementados

- `Button` (primitiva)
- `Badge` (primitiva)
- `Input` (primitiva)
- `Card` (patrón)
- `Tabs` (patrón)
- `Accordion` (patrón)
- `Progress` (patrón)
- `Pagination` (layout)
- `Navbar` (layout)
- `Alert` / `AlertGroup` (feedback)
- `Toast` (feedback)
- `Modal` (feedback)

Cada componente soporta, cuando corresponde, las props:

- `variant` — `"neutral" | "success" | "warning" | "danger" | "info"`
- `size` — `"sm" | "md" | "lg"`

Estas props se implementan mediante la API central en `components/system/variants.ts` (`getVariantClasses`, `sizeClasses`) para mantener consistencia visual.

## Requisitos para desarrollar y ejecutar

Se asume que tienes Node.js y pnpm instalados (el proyecto fue probado con pnpm).

Instalar dependencias:

```powershell
pnpm install
```

Modo desarrollo (Next.js):

```powershell
pnpm dev
```

Lint y chequeos:

```powershell
pnpm run lint
pnpm exec tsc --noEmit
```

Build de producción:

```powershell
pnpm run build
pnpm start
```

## Ejemplos de uso

Button (variantes y tamaños):

```tsx
import { Button } from '@/components/primitives/Button'

<Button variant="success" size="md">Guardar</Button>
<Button variant="danger" size="sm" isLoading>Eliminar</Button>
```

Alert + AlertGroup (propagación de variante):

```tsx
import { AlertGroup } from '@/components/feedback/AlertContext'
import { Alert } from '@/components/feedback/Alerts'

<AlertGroup variant="warning">
  <Alert dismissible>Este es un aviso con variante propagada</Alert>
</AlertGroup>
```

Toast (programático):

```tsx
import { Toast } from '@/components/feedback/Toast'

<Toast variant="info" message="Guardado correctamente" duration={4000} onClose={() => {}} />
```

Modal (accesible):

```tsx
import { Modal } from '@/components/feedback/Modal'

<Modal open={open} onClose={() => setOpen(false)} title="Detalles">Contenido</Modal>
```

Input (label + variantes):

```tsx
import { Input } from '@/components/primitives/Input'

<Input label="Nombre" placeholder="Escribe tu nombre" variant="neutral" size="md" />
```

Otros patrones: `Tabs`, `Accordion`, `Progress`, `Pagination` y `Card` tienen ejemplos y props similares (usar `variant` y `size`).

## Accesibilidad

- Componentes interactivos incluyen roles ARIA básicos (`role="tab"`, `role="dialog"`, `role="status"`, `role="progressbar"`) y atributos como `aria-expanded`, `aria-controls`, `aria-live` donde corresponde.
- Los componentes manejan foco visible via clases utilitarias (`focus-ring`) en `styles/global.css`.

## Desarrollo y siguientes pasos recomendados

1. Añadir pruebas unitarias (Jest + React Testing Library) y pruebas de accesibilidad (axe).
2. Completar la documentación con capturas y Storybook si se desea explorar visualmente los componentes.
3. Automatizar releases y checks con CI (lint + tsc + tests + build).

## Dudas o cambios

Si quieres que adapte los estilos, añada más variantes o escriba tests de ejemplo para `Button` y `Alert`, indícalo y lo hago.

---
Pequeña nota: los componentes y sus props están en `components/`.
