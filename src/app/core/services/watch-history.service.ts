import { Injectable } from '@angular/core';
import { WatchHistoryEvent } from '../../models/watch-history.model';
import { Anime } from '../../models/anime.model';

@Injectable({
  providedIn: 'root'
})
export class WatchHistoryService {
  private history: WatchHistoryEvent[] = [];

  constructor() {
    this.loadHistory();
  }

  private loadHistory(): void {
    const stored = localStorage.getItem('watchHistory');
    if (stored) {
      const parsed = JSON.parse(stored);
      this.history = parsed.map((event: any) => ({
        ...event,
        timestamp: new Date(event.timestamp)
      }));
    }
  }

  private saveHistory(): void {
    localStorage.setItem('watchHistory', JSON.stringify(this.history));
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  addEvent(event: Omit<WatchHistoryEvent, 'id' | 'timestamp'>): void {
    const newEvent: WatchHistoryEvent = {
      ...event,
      id: this.generateId(),
      timestamp: new Date()
    };
    this.history.unshift(newEvent);
    
    // Keep only last 100 events
    if (this.history.length > 100) {
      this.history = this.history.slice(0, 100);
    }
    
    this.saveHistory();
  }

  getHistory(limit?: number): WatchHistoryEvent[] {
    const events = this.history.sort((a, b) => 
      b.timestamp.getTime() - a.timestamp.getTime()
    );
    return limit ? events.slice(0, limit) : events;
  }

  getHistoryByAnime(animeId: number): WatchHistoryEvent[] {
    return this.history
      .filter(event => event.animeId === animeId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  getHistoryByDateRange(startDate: Date, endDate: Date): WatchHistoryEvent[] {
    return this.history.filter(event => {
      const eventDate = new Date(event.timestamp);
      return eventDate >= startDate && eventDate <= endDate;
    });
  }

  getDailyActivity(lastDays: number = 30): Map<string, number> {
    const dailyActivity = new Map<string, number>();
    const now = new Date();
    const startDate = new Date(now.getTime() - lastDays * 24 * 60 * 60 * 1000);

    // Initialize all days with 0
    for (let i = 0; i < lastDays; i++) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateKey = this.getDateKey(date);
      dailyActivity.set(dateKey, 0);
    }

    // Count events per day
    this.history.forEach(event => {
      const eventDate = new Date(event.timestamp);
      if (eventDate >= startDate) {
        const dateKey = this.getDateKey(eventDate);
        dailyActivity.set(dateKey, (dailyActivity.get(dateKey) || 0) + 1);
      }
    });

    return dailyActivity;
  }

  getHourlyActivity(lastDays: number = 90): Map<string, number> {
    const hourlyActivity = new Map<string, number>();
    const now = new Date();
    const startDate = new Date(now.getTime() - lastDays * 24 * 60 * 60 * 1000);

    // Count events per day+hour combination
    this.history.forEach(event => {
      const eventDate = new Date(event.timestamp);
      if (eventDate >= startDate) {
        const dateKey = this.getDateKey(eventDate);
        const hour = eventDate.getHours();
        const hourlyKey = `${dateKey}-${hour}`;
        hourlyActivity.set(hourlyKey, (hourlyActivity.get(hourlyKey) || 0) + 1);
      }
    });

    return hourlyActivity;
  }

  private getDateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  clearHistory(): void {
    this.history = [];
    this.saveHistory();
  }
}