import { Injectable } from '@angular/core';
import { Anime } from '../../models/anime.model';

export interface GenreData {
  genre: string;
  count: number;
  percentage: number;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class GenreAnalysisService {
  private genreColors: { [key: string]: string } = {
    'Action': '#ff6b6b',
    'Adventure': '#f7c948',
    'Comedy': '#7c5cff',
    'Drama': '#ff9f43',
    'Fantasy': '#6545f6',
    'Horror': '#2d3436',
    'Mystery': '#6c5ce7',
    'Romance': '#fd79a8',
    'Sci-Fi': '#00b894',
    'Slice of Life': '#fdcb6e',
    'Sports': '#e17055',
    'Supernatural': '#a29bfe',
    'Thriller': '#d63031',
    'Default': '#7c5cff'
  };

  analyzeGenres(watchlist: Anime[]): GenreData[] {
    const genreCount: { [key: string]: number } = {};
    const totalAnime = watchlist.length;

    if (totalAnime === 0) {
      return [];
    }

    // Count genres
    watchlist.forEach(anime => {
      if (anime.genres && anime.genres.length > 0) {
        anime.genres.forEach(genre => {
          genreCount[genre] = (genreCount[genre] || 0) + 1;
        });
      }
    });

    // Convert to array and calculate percentages
    const genreData: GenreData[] = Object.keys(genreCount).map((genre: string) => ({
      genre,
      count: genreCount[genre],
      percentage: Math.round((genreCount[genre] / totalAnime) * 100),
      color: this.genreColors[genre] || this.genreColors['Default']
    }));

    // Sort by count descending
    return genreData.sort((a, b) => b.count - a.count);
  }

  getTopGenres(watchlist: Anime[], limit: number = 5): GenreData[] {
    const allGenres = this.analyzeGenres(watchlist);
    return allGenres.slice(0, limit);
  }

  getGenreColor(genre: string): string {
    return this.genreColors[genre] || this.genreColors['Default'];
  }

  getUniqueGenres(watchlist: Anime[]): string[] {
    const genres = new Set<string>();
    watchlist.forEach(anime => {
      if (anime.genres) {
        anime.genres.forEach((genre: string) => genres.add(genre));
      }
    });
    return Array.from(genres).sort();
  }
}