# Fútbol Noticias ⚽

Aplicación móvil académica de noticias de fútbol construida con NativeScript, Angular y TypeScript.

## Funciones incluidas
- Búsqueda de noticias por título y resumen.
- Filtros por categoría.
- Listado con plantilla FlexboxLayout y pantalla de detalle.
- Actualización pull-to-refresh que incorpora noticias locales de demostración.
- Menú de acciones para cambiar la categoría de una noticia.
- Mensajes Toast.
- Formulario de suscripción con two-way binding y directiva personalizada de validación de correo.
- Favoritos mediante doble toque y pantalla independiente para consultarlos.
- Animación de rotación del icono de actualización.
- Recursos XML de splash para Android.

## Estructura
- `src/app/pages/news/`: listado, búsqueda y filtros.
- `src/app/pages/news-detail/`: detalle de noticia.
- `src/app/pages/favorites/`: noticias guardadas.
- `src/app/pages/subscribe/`: formulario de suscripción.
- `src/app/services/news.service.ts`: datos locales y favoritos.
- `src/app/directives/valid-email.directive.ts`: validador personalizado.
- `App_Resources/Android/`: recursos de inicio para Android.

## Instalación y ejecución
Se recomienda Node.js 20 LTS y NativeScript CLI compatible con el proyecto. Para Android también necesitas JDK y Android SDK/Build Tools correctamente configurados.

Desde la carpeta del proyecto:

```bash
npm install
ns build android
ns run android
```

## Alcance de los datos
Las noticias incluidas son contenido ficticio/local para demostrar la interfaz y los requisitos académicos. No existe conexión a una API ni actualización deportiva en tiempo real. El formulario tampoco envía datos a un servidor.

## Verificación
El workflow de GitHub Actions comprueba que existan los archivos esenciales e intenta instalar dependencias. Eso no equivale a una compilación Android ni a una prueba en dispositivo. La app debe compilarse y probarse con el entorno Android antes de entregarse.
