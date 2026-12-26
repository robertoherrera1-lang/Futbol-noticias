import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { NewsComponent } from './pages/news/news.component';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';
import { SubscribeComponent } from './pages/subscribe/subscribe.component';
const routes: Routes = [
  { path: '', component: NewsComponent },
  { path: 'detail/:id', component: NewsDetailComponent },
  { path: 'subscribe', component: SubscribeComponent }
];
@NgModule({ imports: [NativeScriptRouterModule.forRoot(routes)], exports: [NativeScriptRouterModule] })
export class AppRoutingModule {}
