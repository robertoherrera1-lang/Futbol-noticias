import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import * as Toast from 'nativescript-toast';
import { Article } from '../../models/article.model';
import { NewsService } from '../../services/news.service';
import { ReadingHistoryService } from '../../services/reading-history.service';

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
    private routerExtensions: RouterExtensions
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
    Toast.makeText('Historial de lectura eliminado').show();
  }

  goBack(): void {
    this.routerExtensions.back();
  }
}
