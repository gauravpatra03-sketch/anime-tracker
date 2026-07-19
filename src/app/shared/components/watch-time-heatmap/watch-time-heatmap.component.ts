import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { WatchHistoryService } from '../../../core/services/watch-history.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-watch-time-heatmap',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './watch-time-heatmap.component.html',
  styleUrls: ['./watch-time-heatmap.component.css']
})
export class WatchTimeHeatmapComponent implements OnInit, OnChanges {
  @Input() daysToShow: number = 90;

  hourlyData: Map<string, number> = new Map();
  days: string[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  hours: number[] = Array.from({ length: 24 }, (_, i) => i);
  maxValue: number = 0;

  constructor(
    private watchHistoryService: WatchHistoryService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.loadHeatmapData();
  }

  ngOnChanges(): void {
    this.loadHeatmapData();
  }

  private loadHeatmapData(): void {
    this.hourlyData = this.watchHistoryService.getHourlyActivity(this.daysToShow);
    
    // Find max value for color scaling across all hourly cells
    const values = Array.from(this.hourlyData.values());
    this.maxValue = Math.max(...values, 1);
  }

  getActivityForDayHour(dayIndex: number, hour: number): number {
    const now = new Date();
    let total = 0;

    // Iterate over the last `daysToShow` days
    for (let i = 0; i < this.daysToShow; i++) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      // Check if this date's day-of-week matches the requested dayIndex
      if (date.getDay() === dayIndex) {
        const dateKey = this.getDateKey(date);
        const hourlyKey = `${dateKey}-${hour}`;
        total += this.hourlyData.get(hourlyKey) || 0;
      }
    }

    return total;
  }

  getCellColor(value: number): string {
    if (this.themeService.isDarkMode) {
      return this.getIntensityColorDark(value);
    }
    return this.getIntensityColor(value);
  }

  getIntensityColor(value: number): string {
    if (value === 0) return 'rgba(247, 201, 72, 0.1)';
    
    const intensity = value / this.maxValue;
    
    if (intensity < 0.25) return 'rgba(247, 201, 72, 0.3)';
    else if (intensity < 0.5) return 'rgba(247, 201, 72, 0.5)';
    else if (intensity < 0.75) return 'rgba(247, 201, 72, 0.7)';
    else return 'rgba(247, 201, 72, 1)';
  }
  
  getIntensityColorDark(value: number): string {
    if (value === 0) return 'rgba(124, 92, 255, 0.1)';
    
    const intensity = value / this.maxValue;
    
    if (intensity < 0.25) return 'rgba(124, 92, 255, 0.3)';
    else if (intensity < 0.5) return 'rgba(124, 92, 255, 0.5)';
    else if (intensity < 0.75) return 'rgba(124, 92, 255, 0.7)';
    else return 'rgba(124, 92, 255, 1)';
  }
  
  getLegendColors(): string[] {
    if (this.themeService.isDarkMode) {
      return [
        'rgba(124, 92, 255, 0.1)',
        'rgba(124, 92, 255, 0.3)',
        'rgba(124, 92, 255, 0.5)',
        'rgba(124, 92, 255, 0.7)',
        'rgba(124, 92, 255, 1)'
      ];
    }
    return [
      'rgba(247, 201, 72, 0.1)',
      'rgba(247, 201, 72, 0.3)',
      'rgba(247, 201, 72, 0.5)',
      'rgba(247, 201, 72, 0.7)',
      'rgba(247, 201, 72, 1)'
    ];
  }

  getTotalActivity(): number {
    return Array.from(this.hourlyData.values()).reduce((sum, val) => sum + val, 0);
  }

  getMostActiveDay(): string {
    const dayActivity = new Map<number, number>();
    
    this.hourlyData.forEach((count, hourlyKey) => {
      // hourlyKey format: "YYYY-MM-DD-HH"
      const datePart = hourlyKey.substring(0, 10);
      const date = new Date(datePart);
      const dayIndex = date.getDay();
      dayActivity.set(dayIndex, (dayActivity.get(dayIndex) || 0) + count);
    });

    let maxCount = 0;
    let mostActiveDayIndex = 0;
    
    dayActivity.forEach((count, dayIndex) => {
      if (count > maxCount) {
        maxCount = count;
        mostActiveDayIndex = dayIndex;
      }
    });

    return this.days[mostActiveDayIndex];
  }

  getMostActiveHour(): number {
    const hourActivity = new Map<number, number>();
    
    this.hourlyData.forEach((count, hourlyKey) => {
      // hourlyKey format: "YYYY-MM-DD-HH"
      const hour = parseInt(hourlyKey.split('-')[3], 10);
      hourActivity.set(hour, (hourActivity.get(hour) || 0) + count);
    });

    let maxCount = 0;
    let mostActiveHour = 0;
    
    hourActivity.forEach((count, hour) => {
      if (count > maxCount) {
        maxCount = count;
        mostActiveHour = hour;
      }
    });

    return mostActiveHour;
  }

  formatHour(hour: number): string {
    if (hour === 0) return '12 AM';
    else if (hour < 12) return `${hour} AM`;
    else if (hour === 12) return '12 PM';
    else return `${hour - 12} PM`;
  }

  private getDateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}