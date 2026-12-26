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
- Formulario con two-way binding y directiva personalizada de validación de correo.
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
- `src/app/directives/valid-email.directive.ts`: validador.
- `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml`: splash Android.

## Requisitos y ejecución
Node.js 22, NativeScript CLI compatible, JDK y Android SDK/Build Tools configurados.

```bash
npm install
ns build android
ns run android
```

## Alcance
Las noticias son ficticias/locales para fines académicos; no hay conexión a una API de noticias ni datos en tiempo real. El formulario es demostrativo y no transmite correos a un servidor. Favoritos e historial se guardan localmente en el dispositivo mediante ApplicationSettings. Las estadísticas se calculan a partir de esos datos locales.

## Verificación
GitHub Actions comprueba archivos esenciales, instala dependencias y ejecuta una comprobación TypeScript. Esto no equivale a una compilación Android ni a pruebas en dispositivo. Antes de entregar, ejecutar y probar la app en un emulador o teléfono Android.
