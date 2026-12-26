import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { registerElement } from '@nativescript/angular';
import { NativeScriptModule } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NewsComponent } from './pages/news/news.component';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';
import { SubscribeComponent } from './pages/subscribe/subscribe.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { HistoryComponent } from './pages/history/history.component';
import { StatisticsComponent } from './pages/statistics/statistics.component';
import { ValidEmailDirective } from './directives/valid-email.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  imports: [NativeScriptModule, FormsModule, AppRoutingModule],
  declarations: [
    AppComponent,
    NewsComponent,
    NewsDetailComponent,
    SubscribeComponent,
    FavoritesComponent,
    HistoryComponent,
    StatisticsComponent,
    ValidEmailDirective
  ],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
