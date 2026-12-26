import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Article } from '../models/article.model';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly favoritesKey = 'futbolNoticias.favoriteIds';
  private readonly demoArticlesKey = 'futbolNoticias.demoArticles';

  private articles: Article[] = [
    { id: 1, title: 'La lucha por el liderato entra en su etapa decisiva', category: 'Liga', summary: 'Los primeros puestos se aprietan y cada jornada puede cambiar el panorama.', body: 'La recta final del campeonato exige regularidad. Los equipos que aspiran al título necesitan cuidar los detalles, administrar sus plantillas y aprovechar los partidos en casa. Esta nota es demostrativa y no representa información deportiva en tiempo real.', source: 'Redacción Fútbol Noticias', date: '25 dic 2026', favorite: false },
    { id: 2, title: 'La cantera gana protagonismo en los clubes', category: 'Análisis', summary: 'Los jóvenes talentos encuentran más oportunidades en el primer equipo.', body: 'La formación juvenil es una inversión deportiva a largo plazo. Dar minutos a futbolistas jóvenes puede aportar energía, identidad y nuevas alternativas tácticas. Esta nota es contenido de ejemplo.', source: 'Redacción Fútbol Noticias', date: '24 dic 2026', favorite: false },
    { id: 3, title: 'Preparación física: el trabajo que no se ve', category: 'Entrenamiento', summary: 'La recuperación y la planificación también deciden partidos.', body: 'El rendimiento no depende únicamente del talento con el balón. La preparación física, el descanso y la prevención de lesiones forman parte del trabajo cotidiano de un equipo competitivo. Esta nota es demostrativa.', source: 'Redacción Fútbol Noticias', date: '23 dic 2026', favorite: false },
    { id: 4, title: 'El análisis táctico transforma la lectura del juego', category: 'Táctica', summary: 'Los cuerpos técnicos utilizan datos y video para preparar cada encuentro.', body: 'El análisis de video permite observar espacios, movimientos y patrones del rival. La tecnología complementa la experiencia del cuerpo técnico, pero la interpretación sigue siendo fundamental. Esta nota es contenido ficticio de muestra.', source: 'Redacción Fútbol Noticias', date: '22 dic 2026', favorite: false }
  ];

  constructor() {
    this.restoreDemoArticles();
    this.restoreFavorites();
  }

  getAll(): Article[] { return this.articles; }
  getById(id: number): Article | undefined { return this.articles.find(a => a.id === id); }
  getFavorites(): Article[] { return this.articles.filter(a => a.favorite); }

  toggleFavorite(article: Article): void {
    article.favorite = !article.favorite;
    const ids = this.readFavoriteIds();
    const updated = article.favorite
      ? Array.from(new Set([...ids, article.id]))
      : ids.filter(id => id !== article.id);
    ApplicationSettings.setString(this.favoritesKey, JSON.stringify(updated));
  }

  private restoreFavorites(): void {
    const ids = this.readFavoriteIds();
    this.articles.forEach(article => article.favorite = ids.includes(article.id));
  }

  private readFavoriteIds(): number[] {
    try {
      const parsed: unknown = JSON.parse(ApplicationSettings.getString(this.favoritesKey, '[]'));
      return Array.isArray(parsed)
        ? Array.from(new Set(parsed.filter((id): id is number => Number.isSafeInteger(id) && id > 0)))
        : [];
    } catch {
      return [];
    }
  }

  private restoreDemoArticles(): void {
    try {
      const parsed: unknown = JSON.parse(ApplicationSettings.getString(this.demoArticlesKey, '[]'));
      if (!Array.isArray(parsed)) return;

      const knownIds = new Set(this.articles.map(article => article.id));
      const restored = parsed.filter((item): item is Article =>
        !!item &&
        Number.isSafeInteger(item.id) &&
        item.id > 4 &&
        !knownIds.has(item.id) &&
        typeof item.title === 'string' &&
        typeof item.category === 'string' &&
        typeof item.summary === 'string' &&
        typeof item.body === 'string' &&
        typeof item.source === 'string' &&
        typeof item.date === 'string'
      ).map(item => ({ ...item, favorite: false }));

      this.articles.push(...restored);
    } catch {
      // Si el almacenamiento está dañado, se conservan las noticias iniciales.
    }
  }

  private saveDemoArticles(): void {
    const demoArticles = this.articles.filter(article => article.id > 4);
    ApplicationSettings.setString(this.demoArticlesKey, JSON.stringify(demoArticles));
  }

  addDemoArticle(): Article {
    const id = Math.max(...this.articles.map(a => a.id), 0) + 1;
    const samples = [
      { title: 'La estrategia también se entrena', category: 'Táctica', summary: 'Una nota de ejemplo se agregó al listado.' },
      { title: 'El fútbol y la tecnología avanzan juntos', category: 'Tecnología', summary: 'Herramientas digitales apoyan el análisis del rendimiento.' },
      { title: 'Claves para construir un equipo competitivo', category: 'Análisis', summary: 'Equilibrio, disciplina y trabajo colectivo marcan diferencias.' }
    ];
    const item = samples[Math.floor(Math.random() * samples.length)];
    const article: Article = { id, ...item, body: 'Esta noticia se agregó localmente para demostrar pull-to-refresh. No procede de un servicio externo ni es información en vivo.', source: 'Contenido de demostración', date: 'Actualizado ahora', favorite: false };
    this.articles.unshift(article);
    this.saveDemoArticles();
    return article;
  }
}
