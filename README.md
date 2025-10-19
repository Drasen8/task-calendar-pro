# Task Calendar Pro - Gestor de Tareas

Una aplicación web para gestionar tareas diarias con seguimiento de tiempo, construida con Next.js y optimizada para GitHub Pages.

## 🚀 Características

- ✅ **Gestión de tareas**: Crear, activar, pausar y eliminar tareas
- ⏰ **Seguimiento de tiempo**: Registro automático de intervalos de trabajo
- 📅 **Calendario**: Navegación por fechas para ver tareas históricas
- 🎨 **Personalización**: 6 colores diferentes para categorizar tareas
- 💾 **Almacenamiento local**: Los datos se guardan en el navegador
- 📥 **Exportar/Importar**: Backup de datos en formato CSV
- 📱 **Responsive**: Funciona en dispositivos móviles y desktop

## 🛠️ Tecnologías

- **Next.js 15** - Framework React con exportación estática
- **TypeScript** - Tipado estático
- **localStorage** - Almacenamiento de datos en el navegador
- **GitHub Pages** - Hosting gratuito

## 🚀 Deployment en GitHub Pages

### Opción 1: Deployment Automático

1. **Fork o clonar este repositorio**
2. **Subir a tu cuenta de GitHub**
3. **Configurar GitHub Pages:**
   - Ve a Settings → Pages
   - Source: "GitHub Actions"
   - El workflow se ejecutará automáticamente

### Opción 2: Build Manual

```bash
# Instalar dependencias
npm install

# Generar build estático
npm run build

# Los archivos estáticos estarán en la carpeta 'out'
```

### Configuración para repositorio específico

Si tu repositorio no se llama exactamente como tu username, edita `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: '/nombre-de-tu-repositorio',
  assetPrefix: '/nombre-de-tu-repositorio/',
};
```

## 💾 Almacenamiento de Datos

### ⚠️ Importante sobre GitHub Pages

GitHub Pages es **hosting estático**, por lo que:
- ❌ No puede ejecutar servidores Node.js
- ❌ No puede escribir archivos en el servidor
- ✅ Puede hospedar aplicaciones React/Next.js como sitios estáticos

### Solución: localStorage

Esta aplicación usa **localStorage** del navegador para guardar datos:

- **Ventajas:**
  - ✅ Funciona offline
  - ✅ No requiere servidor
  - ✅ Gratis y sin límites de API
  - ✅ Datos privados (solo en tu navegador)

- **Limitaciones:**
  - ❌ Datos solo disponibles en el mismo navegador/dispositivo
  - ❌ Se pueden perder al limpiar caché del navegador
  - ❌ No sincroniza entre dispositivos

### Backup de Datos

Para evitar pérdida de datos:

1. **Exportar regularmente**: Usa el botón "💾 Datos" → "📥 Exportar CSV"
2. **Importar cuando necesites**: Restaura desde el archivo CSV
3. **Guardar en la nube**: Guarda los archivos CSV en Google Drive, Dropbox, etc.

## 🔧 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir http://localhost:3001
```

## 📱 Uso de la Aplicación

1. **Crear tarea**: Escribe el nombre y selecciona un color
2. **Activar tarea**: Click en "Activar" para comenzar el seguimiento
3. **Pausar/Parar**: Click en "Parar" cuando termines
4. **Cambiar fecha**: Usa el calendario para ver tareas de otros días
5. **Exportar datos**: Usa el gestor de datos para hacer backup

## 🎨 Colores Disponibles

- 🔴 **Rojo** - Tareas urgentes
- 🟢 **Verde** - Tareas completadas
- 🔵 **Azul** - Tareas de trabajo
- 🟠 **Naranja** - Tareas personales
- 🩷 **Rosa** - Tareas creativas
- 🟣 **Morado** - Tareas de estudio

## 📄 Licencia

MIT License - Siéntete libre de usar y modificar este proyecto.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**¿Preguntas?** Abre un issue en GitHub.
