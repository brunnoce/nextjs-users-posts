## 🚀 Next.js Dashboard – Proyecto de Práctica

Este proyecto es una aplicación de ejemplo creada con **Next.js (App Router)**, pensada como práctica progresiva para entender cómo se trabaja Next.js en escenarios reales.

La app consume una **API pública** para mostrar usuarios y posts, aplicando buenas prácticas de arquitectura, tipado con TypeScript y separación de responsabilidades.

---

## 🛠️ Tecnologías usadas

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- API pública (JSONPlaceholder)

---

## 📚 ¿Qué se practica en este proyecto?

A lo largo del desarrollo se trabajan los siguientes conceptos:

### Fundamentos de Next.js
- App Router vs Pages Router
- Estructura de carpetas (`app/`, `services/`, `types/`)
- `page.tsx` y `layout.tsx`
- Server Components (por defecto)
- Client Components (`"use client"`)

### Fetch de datos en Server Components
- Fetch de datos desde el servidor
- Tipado de respuestas de API
- Uso de DTOs y transformación de datos
- Manejo de errores en server
- Cache y revalidación básica
- Loading states (`loading.tsx`)
- Error boundaries (`error.tsx`)
- Página `not-found.tsx`

### Consumo de APIs externas
- Uso de APIs públicas reales (users / posts)
- Services para encapsular lógica de fetch
- Tipos compartidos (`types/`)
- Separación entre DTOs y modelos de UI
- Reutilización de lógica con TypeScript

### Client Components (próximo bloque)
- Uso de `"use client"`
- Manejo de estado (`useState`, `useEffect`)
- Estados de loading / error / success
- Fetch desde el cliente
- Formularios simples
- Interacciones básicas (botones, eventos)

---

## ▶️ Cómo correr el proyecto

Primero, instalá las dependencias:

```bash
npm install
```

Luego, ejecutá el servidor de desarrollo:

```bash
npm run dev
```
Abrí http://localhost:3000/ en tu navegador para ver la aplicación.

## 🧠 Objetivo del proyecto

Este proyecto no busca ser una app final de producción, sino un entorno de aprendizaje realista, donde se practican conceptos que se usan en proyectos laborales con Next.js.

La idea es ir sumando complejidad de forma progresiva y entender el porqué de cada decisión, no solo hacer que “funcione”.
