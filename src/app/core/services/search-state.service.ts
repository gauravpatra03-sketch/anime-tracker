import { Injectable } from '@angular/core';
import { Anime } from 'src/app/models/anime.model';

@Injectable({ providedIn: 'root' })
export class SearchStateService {

  query = '';
  page = 1;

  results: Anime[] = [];
  scrollY = 0;

  cache = new Map<string, Anime[]>();

  save(query: string, page: number, results: Anime[]) {
    this.query = query;
    this.page = page;
    this.results = results;
  }

  saveScroll(y: number) {
    this.scrollY = y;
  }

  restoreScroll() {
    if (this.scrollY > 0) {
      // Defer until the view has rendered the results
      setTimeout(() => {
        window.scrollTo({ top: this.scrollY, behavior: 'auto' });
      }, 0);
    }
  }

  getCacheKey(
    query: string,
    page: number,
    genre: string = '',
    sort: string = '',
    category: string = ''
  ) {
    return `${query}-${page}-${genre}-${sort}-${category}`;
  }

  clearState() {
    this.query = '';
    this.page = 1;
    this.results = [];
    this.scrollY = 0;
  }
}