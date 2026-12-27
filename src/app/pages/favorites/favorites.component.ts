import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { NewsService } from '../../services/news.service';
import { ToastService } from '../../services/toast.service';
import { Article } from '../../models/article.model';

@Component({
  standalone: false, selector: 'app-favorites', templateUrl: './favorites.component.html' })
export class FavoritesComponent implements OnInit {
  articles: Article[] = [];
  constructor(
    private news: NewsService,
    private routerExtensions: RouterExtensions,
    private toast: ToastService
  ) {}
  ngOnInit(): void { this.refresh(); }
  refresh(): void { this.articles = [...this.news.getFavorites()]; }
  openDetail(article: Article): void { this.routerExtensions.navigate(['/detail', article.id]); }
  removeFavorite(article: Article): void {
    this.news.toggleFavorite(article);
    this.refresh();
    this.toast.show('Se quitó de favoritos');
  }
  goBack(): void { this.routerExtensions.back(); }
}
