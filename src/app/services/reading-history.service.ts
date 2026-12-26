import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

@Injectable({ providedIn: 'root' })
export class ReadingHistoryService {
  private readonly storageKey = 'futbolNoticias.readingHistory';
  private readonly maxItems = 20;

  getRecentIds(): number[] {
    try {
      const parsed: unknown = JSON.parse(ApplicationSettings.getString(this.storageKey, '[]'));
      return Array.isArray(parsed) ? parsed.filter(id => Number.isInteger(id)) : [];
    } catch {
      return [];
    }
  }

  record(articleId: number): void {
    const updated = [articleId, ...this.getRecentIds().filter(id => id !== articleId)]
      .slice(0, this.maxItems);
    ApplicationSettings.setString(this.storageKey, JSON.stringify(updated));
  }

  clear(): void {
    ApplicationSettings.setString(this.storageKey, '[]');
  }
}
