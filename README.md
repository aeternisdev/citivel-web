# Mi Aplicación React con TypeScript

Una aplicación web moderna construida con React, TypeScript, Vite y Tailwind CSS.

## 🚀 Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite 4.5.x** - Herramienta de construcción rápida
- **React Router v6** - Enrutamiento de la aplicación
- **Tailwind CSS** - Framework de CSS utilitario
- **PostCSS** - Procesador de CSS
- **ESLint** - Linter para calidad de código

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Button.tsx      # Componente de botón
│   └── Card.tsx        # Componente de tarjeta
├── layouts/            # Layouts de la aplicación
│   └── MainLayout.tsx  # Layout principal
├── pages/              # Páginas de la aplicación
│   ├── HomePage.tsx    # Página de inicio
│   ├── AboutPage.tsx   # Página Acerca de
│   └── ContactPage.tsx # Página de contacto
├── hooks/              # Hooks personalizados
│   └── useLocalStorage.ts
├── utils/              # Utilidades y helpers
│   └── helpers.ts
├── types/              # Definiciones de tipos
│   └── index.ts
├── styles/             # Estilos adicionales
├── assets/             # Recursos estáticos
└── App.tsx             # Componente principal
```

## 🛠️ Instalación y Uso

### Prerrequisitos

- Node.js (versión 18.17.1 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd citivel
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎨 Características

### Componentes Reutilizables

- **Button**: Componente de botón con múltiples variantes y tamaños
- **Card**: Componente de tarjeta para mostrar contenido

### Layouts

- **MainLayout**: Layout principal con header, contenido y footer

### Páginas

- **HomePage**: Página de inicio con características destacadas
- **AboutPage**: Página Acerca de con información del proyecto
- **ContactPage**: Página de contacto con formulario funcional

### Hooks Personalizados

- **useLocalStorage**: Hook para manejar localStorage de forma segura

### Utilidades

- Funciones de formateo de fechas
- Validación de emails
- Formateo de moneda
- Generación de IDs únicos

## 📝 Tipos TypeScript

El proyecto incluye definiciones de tipos para:

- Usuarios
- Respuestas de API
- Parámetros de paginación
- Campos de formulario

## 🎯 Próximos Pasos

- [ ] Agregar tests unitarios
- [ ] Implementar autenticación
- [ ] Agregar más páginas y funcionalidades
- [ ] Optimizar el rendimiento
- [ ] Agregar PWA capabilities
- [ ] Actualizar a Node.js 20+ para usar versiones más recientes de las dependencias

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.
