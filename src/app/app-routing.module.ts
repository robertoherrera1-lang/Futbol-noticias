import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { NewsComponent } from './pages/news/news.component';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';
import { SubscribeComponent } from './pages/subscribe/subscribe.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { HistoryComponent } from './pages/history/history.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';

const routes: Routes = [
  { path: '', component: NewsComponent },
  { path: 'detail/:id', component: NewsDetailComponent },
  { path: 'subscribe', component: SubscribeComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'history', component: HistoryComponent },
  { path: 'statistics', component: StatisticsComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule]
})
export class AppRoutingModule {}
