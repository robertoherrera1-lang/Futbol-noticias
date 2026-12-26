# Lista de comprobación — Fútbol Noticias

| # | Criterio solicitado | Ubicación |
|---|---|---|
| 1 | Búsqueda, ListView, plantilla anidada y FlexboxLayout | `src/app/pages/news/news.component.html` |
| 2 | RouterExtensions.navigate del listado al detalle | `src/app/pages/news/news.component.ts` |
| 3 | Pull-to-refresh y alta de nuevos elementos | `news.component.html`, `news.component.ts`, `news.service.ts` |
| 4 | Diálogo action que modifica un atributo | `news.component.ts` — modifica `article.category` |
| 5 | Toast | Componentes news, favorites y subscribe |
| 6 | Two-way binding [(ngModel)] | `news.component.html`, `subscribe.component.html` |
| 7 | Directiva Angular de validación | `src/app/directives/valid-email.directive.ts` |
| 8 | Gesto doubleTap | `news.component.html` — favoritos |
| 9 | Animación de icono | `news.component.ts` |
| 10 | Splash Android personalizado | `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml` |

## Alcance y pruebas
Las noticias son locales y ficticias. El workflow valida archivos, dependencias y tipos TypeScript. La compilación Android y la interacción real deben probarse en emulador o dispositivo antes de entregar.
