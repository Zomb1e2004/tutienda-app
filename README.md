# 🛍️ TuTienda App

Aplicación web de gestión de tienda que permite administrar **productos**, **clientes** y **ventas** desde una interfaz moderna y sin necesidad de backend ni base de datos remota. Toda la información se persiste localmente en el navegador mediante **IndexedDB**.

---

## 🚀 Tecnologías utilizadas

| Tecnología | Versión | Rol |
|---|---|---|
| [Svelte](https://svelte.dev/) | v5 | Framework de UI principal |
| [Vite](https://vitejs.dev/) | v8 | Bundler / Dev server |
| [TypeScript](https://www.typescriptlang.org/) | ~5.9 | Tipado estático |
| [svelte-spa-router](https://github.com/ItalyPaleAle/svelte-spa-router) | v5 | Enrutamiento SPA |
| [idb](https://github.com/jakearchibald/idb) | v8 | Wrapper de IndexedDB |
| [ApexCharts](https://apexcharts.com/) | v5 | Gráficas y visualización de datos |
| [svelte-sonner](https://github.com/wobsoriano/svelte-sonner) | v1 | Notificaciones toast |

---

## 🎨 Librería CSS

El proyecto usa **[Tailwind CSS v4](https://tailwindcss.com/)** integrado directamente como plugin de Vite (`@tailwindcss/vite`), sin archivo de configuración `tailwind.config.js` — aprovechando el nuevo sistema de configuración basado en CSS nativo de la v4.

---

## 🏗️ Arquitectura — Modular por dominio

El proyecto sigue una arquitectura **modular basada en dominios de negocio**. Cada módulo es autónomo y contiene sus propias capas internas:

```
src/
├── config/
│   └── database/
│       └── database.config.ts   # Configuración de IndexedDB (idb)
│
├── shared/                      # Código reutilizable entre módulos
│   ├── components/              # Componentes base genéricos (NavBar, BaseTable, BaseModal...)
│   ├── services/
│   │   └── base.service.ts      # Servicio CRUD genérico sobre IndexedDB
│   └── utils/                   # Utilidades transversales (filtros, formateo de fechas)
│
├── modules/                     # Módulos de dominio
│   ├── products/
│   │   ├── components/          # Componentes específicos de productos
│   │   ├── models/              # Interfaces / tipos TypeScript
│   │   ├── pages/               # Página principal del módulo
│   │   └── services/            # Lógica de acceso a datos de productos
│   │
│   ├── clients/
│   │   ├── components/
│   │   ├── models/
│   │   ├── pages/
│   │   └── services/
│   │
│   └── sales/
│       ├── components/
│       ├── models/
│       ├── pages/
│       └── services/
│
├── App.svelte                   # Raíz: Router + NavBar
├── app.css                      # Estilos globales
└── main.ts                      # Punto de entrada
```

### Patrón de servicio compartido

`shared/services/base.service.ts` expone un objeto `dbService` con operaciones CRUD genéricas (`save`, `getAll`, `getById`, `remove`) que cada módulo consume pasando el nombre del *object store* correspondiente.

---

## 🗺️ Enrutamiento

Se usa **`svelte-spa-router`**, que implementa enrutamiento **hash-based** (`/#/ruta`). Las rutas se definen en `App.svelte` como un objeto plano:

```ts
const routes = {
  "/":         SalesPage,     // ruta por defecto
  "/products": ProductsPage,
  "/clients":  ClientsPage,
  "/sales":    SalesPage,
};
```

El componente `<Router {routes} />` se monta dentro de `App.svelte`, envuelto por la `<NavBar />` global.

---

## 📦 Módulos de la aplicación

### 🧾 Ventas (`/sales`)
- Registro de ventas vinculando producto y cliente.
- Visualización con gráficas (ApexCharts): ventas mensuales, por categoría, etc.
- Listado de ventas recientes y totales.
- Posibilidad de cancelar ventas.

### 📦 Productos (`/products`)
- Alta y edición de productos con precio de compra/venta y stock.
- Métricas: productos populares, sin movimiento, con bajo stock, inactivos.
- Indicador de rentabilidad (precio venta > precio compra y más de 6 ventas).

### 👥 Clientes (`/clients`)
- Registro de clientes.
- Métricas: clientes activos/inactivos, nuevos del mes, top clientes por ventas.
- Búsqueda y filtrado de clientes.

---

## 💾 Persistencia de datos

Toda la información se almacena **localmente en el navegador** usando **IndexedDB** a través de la librería `idb`. No existe backend ni base de datos remota.

Se definen tres *object stores*:

| Store | Descripción |
|---|---|
| `products` | Catálogo de productos |
| `clients` | Base de clientes |
| `sales` | Historial de ventas |

---

## ▶️ Comandos

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Verificar tipos TypeScript + Svelte
npm run check
```
