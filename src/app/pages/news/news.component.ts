import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { NewsService } from '../../services/news.service';
import { ToastService } from '../../services/toast.service';
import { Article } from '../../models/article.model';

@Component({
  standalone: false, selector: 'app-news', templateUrl: './news.component.html' })
export class NewsComponent implements OnInit {
  articles: Article[] = [];
  searchText = '';
  categoryFilter = 'Todas';
  readonly categories = ['Todas', 'Liga', 'Análisis', 'Táctica', 'Tecnología', 'Entrenamiento'];

  constructor(
    private news: NewsService,
    private routerExtensions: RouterExtensions,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.articles = [...this.news.getAll()];
  }

  get filteredArticles(): Article[] {
    const q = this.searchText.toLowerCase().trim();
    return this.articles.filter(a =>
      (this.categoryFilter === 'Todas' || a.category === this.categoryFilter) &&
      (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    );
  }

  selectCategory(category: string): void { this.categoryFilter = category; }

  openDetail(article: Article): void {
    this.routerExtensions.navigate(['/detail', article.id]);
  }

  openFavorites(): void { this.routerExtensions.navigate(['/favorites']); }
  openHistory(): void { this.routerExtensions.navigate(['/history']); }
  openStatistics(): void { this.routerExtensions.navigate(['/statistics']); }

  onRefresh(args: any): void {
    this.news.addDemoArticle();
    this.articles = [...this.news.getAll()];
    args.object.refreshing = false;
    this.toast.show('Noticias actualizadas');
  }

  async chooseCategory(article: Article): Promise<void> {
    const selected = await action({
      title: 'Cambiar categoría',
      message: 'Selecciona una categoría para esta noticia',
      cancelButtonText: 'Cancelar',
      actions: ['Liga', 'Análisis', 'Táctica', 'Tecnología', 'Entrenamiento']
    });
    if (selected && selected !== 'Cancelar') {
      article.category = selected;
      this.articles = [...this.news.getAll()];
      this.toast.show('Categoría modificada');
    }
  }

  onDoubleTap(article: Article): void {
    this.news.toggleFavorite(article);
    this.articles = [...this.news.getAll()];
    this.toast.show(article.favorite ? 'Añadida a favoritos' : 'Quitada de favoritos');
  }

  animateRefreshIcon(view: any): void {
    view.animate({ rotate: 360, duration: 450 }).then(() => view.rotate = 0);
    this.news.addDemoArticle();
    this.articles = [...this.news.getAll()];
    this.toast.show('Se agregó una noticia de muestra');
  }

  openSubscribe(): void { this.routerExtensions.navigate(['/subscribe']); }
}
