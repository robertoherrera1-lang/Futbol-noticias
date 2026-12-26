import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

@Injectable({ providedIn: 'root' })
export class ReadingHistoryService {
  private readonly storageKey = 'futbolNoticias.readingHistory';
  private readonly maxItems = 20;

  getRecentIds(): number[] {
    try {
      const parsed: unknown = JSON.parse(ApplicationSettings.getString(this.storageKey, '[]'));
      if (!Array.isArray(parsed)) return [];
      return Array.from(new Set(
        parsed.filter((id): id is number => Number.isSafeInteger(id) && id > 0)
      )).slice(0, this.maxItems);
    } catch {
      return [];
    }
  }

  record(articleId: number): void {
    if (!Number.isSafeInteger(articleId) || articleId <= 0) return;
    const updated = [articleId, ...this.getRecentIds().filter(id => id !== articleId)]
      .slice(0, this.maxItems);
    ApplicationSettings.setString(this.storageKey, JSON.stringify(updated));
  }

  clear(): void {
    ApplicationSettings.setString(this.storageKey, '[]');
  }
}
