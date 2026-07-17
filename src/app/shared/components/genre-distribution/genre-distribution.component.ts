import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { GenreAnalysisService, GenreData } from '../../../core/services/genre-analysis.service';
import { Anime } from '../../../models/anime.model';

@Component({
  selector: 'app-genre-distribution',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './genre-distribution.component.html',
  styleUrls: ['./genre-distribution.component.css']
})
export class GenreDistributionComponent implements OnInit, OnChanges {
  @Input() watchlist: Anime[] = [];
  @Input() topN: number = 10;

  genreData: GenreData[] = [];
  totalGenres: number = 0;

  constructor(private genreAnalysisService: GenreAnalysisService) {}

  ngOnInit(): void {
    this.analyzeGenres();
  }

  ngOnChanges(): void {
    this.analyzeGenres();
  }

  private analyzeGenres(): void {
    this.genreData = this.genreAnalysisService.getTopGenres(this.watchlist, this.topN);
    this.totalGenres = this.genreData.reduce((sum, genre) => sum + genre.count, 0);
  }

  getGenrePercentage(count: number): number {
    if (this.totalGenres === 0) return 0;
    return Math.round((count / this.totalGenres) * 100);
  }

  getGenreColor(genre: string): string {
    return this.genreAnalysisService.getGenreColor(genre);
  }
}