import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { NewsService } from '../../services/news.service';
import { ReadingHistoryService } from '../../services/reading-history.service';
import { Article } from '../../models/article.model';

@Component({
  standalone: false, selector: 'app-news-detail', templateUrl: './news-detail.component.html' })
export class NewsDetailComponent implements OnInit {
  article: Article | undefined;

  constructor(
    private route: ActivatedRoute,
    private news: NewsService,
    private history: ReadingHistoryService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.article = this.news.getById(Number(this.route.snapshot.params['id']));
    if (this.article) {
      this.history.record(this.article.id);
    }
  }

  goBack(): void { this.location.back(); }
}
