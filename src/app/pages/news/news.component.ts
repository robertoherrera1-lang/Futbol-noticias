import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { Toast } from 'nativescript-toast';
import { NewsService } from '../../services/news.service';
import { Article } from '../../models/article.model';

@Component({ selector: 'app-news', templateUrl: './news.component.html' })
export class NewsComponent implements OnInit {
  articles: Article[] = [];
  searchText = '';
  categoryFilter = 'Todas';
  constructor(private news: NewsService, private routerExtensions: RouterExtensions) {}
  ngOnInit(): void { this.articles = [...this.news.getAll()]; }

  get filteredArticles(): Article[] {
    const q = this.searchText.toLowerCase().trim();
    return this.articles.filter(a =>
      (this.categoryFilter === 'Todas' || a.category === this.categoryFilter) &&
      (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    );
  }

  openDetail(article: Article): void {
    this.routerExtensions.navigate(['/detail', article.id]);
  }

  onRefresh(args: any): void {
    this.news.addDemoArticle();
    this.articles = [...this.news.getAll()];
    args.object.refreshing = false;
    Toast.makeText('Noticias actualizadas').show();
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
      this.articles = [...this.articles];
      Toast.makeText('Categoría modificada').show();
    }
  }

  onDoubleTap(article: Article): void {
    this.news.toggleFavorite(article);
    this.articles = [...this.articles];
    Toast.makeText(article.favorite ? 'Añadida a favoritos' : 'Quitada de favoritos').show();
  }

  animateRefreshIcon(view: any): void {
    view.animate({ rotate: 360, duration: 450 }).then(() => view.rotate = 0);
    this.news.addDemoArticle();
    this.articles = [...this.news.getAll()];
    Toast.makeText('Se agregó una noticia de muestra').show();
  }

  openSubscribe(): void { this.routerExtensions.navigate(['/subscribe']); }
}
