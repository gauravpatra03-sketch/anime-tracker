import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { WatchHistoryService } from '../../../core/services/watch-history.service';
import { ToastService } from '../../../core/services/toast.service';
import { WatchHistoryEvent } from '../../../models/watch-history.model';

@Component({
  selector: 'app-watch-history-timeline',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './watch-history-timeline.component.html',
  styleUrls: ['./watch-history-timeline.component.css']
})
export class WatchHistoryTimelineComponent implements OnInit, OnChanges {
  @Input() limit: number = 20;
  @Input() showAll: boolean = false;

  events: WatchHistoryEvent[] = [];
  displayEvents: WatchHistoryEvent[] = [];

  constructor(
    private watchHistoryService: WatchHistoryService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  ngOnChanges(): void {
    this.loadHistory();
  }

  private loadHistory(): void {
    this.events = this.watchHistoryService.getHistory(this.showAll ? undefined : this.limit);
    this.displayEvents = this.events;
  }

  getEventIcon(eventType: string): string {
    switch (eventType) {
      case 'added': return 'add_circle';
      case 'started': return 'play_circle';
      case 'progress': return 'trending_up';
      case 'completed': return 'check_circle';
      case 'dropped': return 'cancel';
      default: return 'push_pin';
    }
  }

  getEventDescription(event: WatchHistoryEvent): string {
    switch (event.eventType) {
      case 'added':
        return `Added to watchlist`;
      case 'started':
        return `Started watching`;
      case 'progress':
        return `Watched episode ${event.episodeNumber}/${event.totalEpisodes}`;
      case 'completed':
        return `Completed all episodes`;
      case 'dropped':
        return `Dropped from watchlist`;
      default:
        return 'Unknown event';
    }
  }

  formatDate(date: Date): string {
    const now = new Date();
    const eventDate = new Date(date);
    const diffTime = now.getTime() - eventDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return diffMinutes === 0 ? 'Just now' : `${diffMinutes} minute(s) ago`;
      }
      return `${diffHours} hour(s) ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} day(s) ago`;
    } else {
      return eventDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: eventDate.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  }

  clearHistory(): void {
    this.toastService.confirm('Are you sure you want to clear all watch history?')
      .subscribe(result => {
        if (result) {
          this.watchHistoryService.clearHistory();
          this.loadHistory();
        }
      });
  }
}
