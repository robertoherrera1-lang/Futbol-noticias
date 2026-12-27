import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Article } from '../../models/article.model';
import { NewsService } from '../../services/news.service';
import { ReadingHistoryService } from '../../services/reading-history.service';
import { ToastService } from '../../services/toast.service';

@Component({
  standalone: false,
  selector: 'app-history',
  templateUrl: './history.component.html'
})
export class HistoryComponent implements OnInit {
  articles: Article[] = [];

  constructor(
    private history: ReadingHistoryService,
    private news: NewsService,
    private routerExtensions: RouterExtensions,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.articles = this.history.getRecentIds()
      .map(id => this.news.getById(id))
      .filter((article): article is Article => !!article);
  }

  openDetail(article: Article): void {
    this.routerExtensions.navigate(['/detail', article.id]);
  }

  clearHistory(): void {
    this.history.clear();
    this.refresh();
    this.toast.show('Historial de lectura eliminado');
  }

  goBack(): void {
    this.routerExtensions.back();
  }
}
