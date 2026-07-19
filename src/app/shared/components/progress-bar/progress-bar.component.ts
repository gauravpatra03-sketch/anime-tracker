import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.css']
})
export class ProgressBarComponent implements OnChanges {

  @Input()
  watchedEpisodes = 0;

  @Input()
  totalEpisodes = 0;

  animatedWidth = 0;

  get progressPercentage(): number {

    if (!this.totalEpisodes) {
      return 0;
    }

    return Math.round(
      (this.watchedEpisodes / this.totalEpisodes)
      * 100
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Reset to 0 and animate to target whenever inputs change
    this.animatedWidth = 0;
    setTimeout(() => {
      this.animatedWidth = this.progressPercentage;
    }, 50);
  }

  getPercentage() {
    return Math.round(
      (this.watchedEpisodes /
        this.totalEpisodes) * 100
    );
  }
}