# Fútbol Noticias ⚽

Aplicación móvil académica de noticias de fútbol construida con NativeScript, Angular y TypeScript.

## Funciones
- Búsqueda por título y resumen.
- Filtros por categoría.
- Listado con ListView, plantilla FlexboxLayout y vista de detalle.
- Navegación a detalle mediante RouterExtensions.
- Pull-to-refresh que agrega noticias locales de demostración.
- Diálogo de acciones para cambiar la categoría de una noticia.
- Notificaciones Toast.
- Formulario con two-way binding y validación personalizada de correo.
- Favoritos mediante doble toque y pantalla independiente.
- Persistencia local de favoritos mediante ApplicationSettings.
- Historial de lectura de las últimas 20 noticias, con opción para volver a abrirlas y limpiar el historial.
- Persistencia local de las noticias de demostración agregadas mediante actualización, para conservar sus identificadores y evitar que favoritos e historial apunten a publicaciones distintas después de reiniciar la app.
- **Panel de estadísticas:** total de publicaciones, categorías, favoritos y lecturas recientes, con distribución por categoría.
- Animación de rotación del icono de actualización.
- Splash screen personalizado para Android.

## Estructura
- `src/app/pages/news/`: listado, búsqueda y filtros.
- `src/app/pages/news-detail/`: detalle y registro de lectura.
- `src/app/pages/favorites/`: favoritos.
- `src/app/pages/history/`: historial de lectura.
- `src/app/pages/statistics/`: resumen y estadísticas locales.
- `src/app/pages/subscribe/`: formulario.
- `src/app/services/news.service.ts`: datos locales y favoritos persistentes.
- `src/app/services/reading-history.service.ts`: almacenamiento del historial.
- `App_Resources/Android/`: recursos visuales de Android.

## APK Android
La compilación Android se genera mediante GitHub Actions. Para descargar el instalador:
1. Abre [la ejecución de compilación Android](https://github.com/robertoherrera1-lang/Futbol-noticias/actions/runs/52034204424).
2. Busca la sección **Artifacts**.
3. Descarga **futbol-noticias-android** y extrae el ZIP.
4. Instala el archivo `debug/app-debug.apk` en un dispositivo Android.

El APK generado es una compilación **Debug**, destinada a instalación y demostración. No es una versión Release firmada para publicarse en Google Play. Los artifacts de Actions son temporales y pueden caducar según la retención configurada en GitHub.

## Requisitos y ejecución local
Node.js 22, NativeScript CLI compatible, JDK y Android SDK/Build Tools configurados.

```bash
npm install
ns build android
ns run android
```

## Alcance
Las noticias son ficticias/locales para fines académicos; no hay conexión a una API de noticias ni datos en tiempo real. El formulario es demostrativo y no transmite correos a un servidor. Favoritos e historial se guardan localmente en el dispositivo mediante ApplicationSettings. Las estadísticas se calculan a partir de esos datos locales.

## Verificación
GitHub Actions ejecuta la validación del proyecto y la compilación Android. La compilación Android de demostración produjo el artifact descargable indicado arriba. Aún se recomienda instalarlo y probar sus pantallas y funciones en un teléfono o emulador Android antes de considerarlo verificado en dispositivo real.
