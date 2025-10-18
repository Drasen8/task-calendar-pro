# 🚀 Guía de Deployment para GitHub Pages

## ✅ Tu aplicación está lista para GitHub Pages

### 📋 Checklist completado:

- ✅ **Next.js configurado** para exportación estática
- ✅ **localStorage implementado** (reemplaza la API)
- ✅ **Build exitoso** genera archivos estáticos en `/out`
- ✅ **GitHub Actions** configurado para deployment automático
- ✅ **Gestión de datos** con exportar/importar CSV
- ✅ **Colores mejorados** para mejor contraste

## 🛠️ Pasos para Deploy:

### 1. Subir a GitHub
```bash
# Inicializar git (si no lo has hecho)
git init
git add .
git commit -m "Initial commit - Gestor de Tareas ready for GitHub Pages"

# Conectar con tu repositorio de GitHub
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

### 2. Configurar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: **"GitHub Actions"**
4. ¡Listo! El deployment será automático

### 3. Si tu repo tiene nombre específico
Edita `next.config.ts` y descomenta estas líneas:
```typescript
basePath: '/nombre-de-tu-repositorio',
assetPrefix: '/nombre-de-tu-repositorio/',
```

## 📊 Almacenamiento de Datos

### ⚠️ Importante:
- Los datos se guardan en **localStorage** del navegador
- **NO se pierden** al cerrar el navegador
- **SÍ se pierden** si limpias la caché del navegador
- **NO se sincronizan** entre dispositivos

### 💾 Backup recomendado:
1. Exporta tus datos regularmente (botón "💾 Datos")
2. Guarda los archivos CSV en Google Drive/Dropbox
3. Importa cuando cambies de dispositivo

## 🌐 Tu app funcionará en:
- `https://TU_USUARIO.github.io/TU_REPOSITORIO/` (si el repo tiene nombre específico)
- `https://TU_USUARIO.github.io/` (si el repo se llama TU_USUARIO.github.io)

## 🎉 ¡Disfruta tu gestor de tareas!

La aplicación ahora es completamente funcional como una PWA estática, perfecta para uso personal y productividad diaria.
