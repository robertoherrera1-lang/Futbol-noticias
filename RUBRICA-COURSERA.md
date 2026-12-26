# Lista de comprobación — Fútbol Noticias

| # | Criterio solicitado | Ubicación en el proyecto |
|---|---|---|
| 1 | Búsqueda con ListView, plantilla anidada y FlexboxLayout | `src/app/pages/news/news.component.html` |
| 2 | Navegación al detalle con RouterExtensions.navigate | `src/app/pages/news/news.component.ts` |
| 3 | Pull-to-refresh y alta de elementos | `news.component.html`, `news.component.ts`, `news.service.ts` |
| 4 | Diálogo action que modifica un atributo | `news.component.ts` — cambia `article.category` |
| 5 | Toast informativo | `news.component.ts`, `subscribe.component.ts` |
| 6 | Two-way binding [(ngModel)] | `news.component.html`, `subscribe.component.html` |
| 7 | Directiva de validación Angular | `src/app/directives/valid-email.directive.ts` |
| 8 | Gesto doubleTap | `news.component.html` — alterna favoritos |
| 9 | Animación de icono | `news.component.ts` — animación de rotación |
| 10 | Splash personalizado para Android | `App_Resources/Android/src/main/res/drawable/` y `values/colors.xml` |

## Consideraciones de evaluación
- El contenido de noticias es local y demostrativo; no es una fuente de noticias reales.
- Los recursos XML de splash están incluidos, pero su presentación debe confirmarse en una compilación Android.
- El workflow de GitHub Actions realiza una comprobación básica de archivos e instalación de dependencias; no demuestra que la app compile o funcione en un dispositivo.
