import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Article } from '../../models/article.model';
import { NewsService } from '../../services/news.service';
import { ReadingHistoryService } from '../../services/reading-history.service';

interface CategoryStat {
  name: string;
  count: number;
  percentage: number;
}

@Component({
  standalone: false,
  selector: 'app-statistics',
  templateUrl: './statistics.component.html'
})
export class StatisticsComponent implements OnInit {
  totalArticles = 0;
  totalFavorites = 0;
  totalRead = 0;
  categories: CategoryStat[] = [];

  constructor(
    private news: NewsService,
    private history: ReadingHistoryService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    const articles: Article[] = this.news.getAll();
    this.totalArticles = articles.length;
    this.totalFavorites = this.news.getFavorites().length;
    this.totalRead = this.history.getRecentIds()
      .filter(id => !!this.news.getById(id)).length;

    const counts = articles.reduce((result, article) => {
      result[article.category] = (result[article.category] || 0) + 1;
      return result;
    }, {} as { [category: string]: number });

    this.categories = Object.keys(counts)
      .sort((a, b) => counts[b] - counts[a])
      .map(name => ({
        name,
        count: counts[name],
        percentage: this.totalArticles
          ? Math.round((counts[name] / this.totalArticles) * 100)
          : 0
      }));
  }

  goBack(): void {
    this.routerExtensions.back();
  }
}
