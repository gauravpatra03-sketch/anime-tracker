import {
  Component,
  OnInit
} from '@angular/core';
import { AnimeService } from 'src/app/core/services/anime.service';
import {
  Subject,
  debounceTime,
  distinctUntilChanged
} from 'rxjs';
import { retry } from 'rxjs/operators';
import { Anime } from 'src/app/models/anime.model';
import {
  ActivatedRoute,
  Router
} from '@angular/router';
import { Location } from '@angular/common';
import { SearchStateService } from 'src/app/core/services/search-state.service';
import { HostListener } from '@angular/core';
import { GenreAnalysisService } from 'src/app/core/services/genre-analysis.service';

const PAGE_SIZE = 20;

export interface SearchFilters {
  genre: string;
  sort: string;
  category: string;
}

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  searchText: string = '';
  animes: Anime[] = [];
  page = 1;
  hasMore = true;
  isLoadingMore = false;
  loading = false;
  errorMessage = '';

  // Filter state
  genres: string[] = [];
  selectedGenre: string = '';
  selectedSort: string = '';
  selectedCategory: string = '';

  readonly sortOptions: { value: string; label: string }[] = [
    { value: '', label: 'Relevance' },
    { value: 'SCORE_DESC', label: 'Highest Rated' },
    { value: 'POPULARITY_DESC', label: 'Most Popular' },
    { value: 'TRENDING_DESC', label: 'Trending' },
    { value: 'START_DATE_DESC', label: 'Newest' },
    { value: 'START_DATE', label: 'Oldest' },
    { value: 'FAVOURITES_DESC', label: 'Most Favorited' }
  ];

  readonly categoryOptions: { value: string; label: string }[] = [
    { value: 'recent', label: 'Recent Releases' },
    { value: 'seasonal', label: 'Seasonal' },
    { value: 'popular', label: 'Popular' },
    { value: 'trending', label: 'Trending' }
  ];

  private searchSubject =
    new Subject<string>();

  constructor(
    private animeService: AnimeService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private searchState: SearchStateService,
    private genreService: GenreAnalysisService
  ) { }

  goBack() {
    this.location.back();
  }

  retrySearch(): void {
    this.search();
  }

  trackById(index: number, anime: Anime): number {
    return anime.id;
  }

  get hasActiveFilters(): boolean {
    return !!this.selectedGenre ||
      !!this.selectedSort ||
      !!this.selectedCategory;
  }

  /**
   * Resolve the effective sort/category/season for the current selection.
   */
  private resolveQueryOptions(): {
    genre: string;
    sort: string;
    season: string;
    seasonYear: number;
    category: string;
  } {
    let sort = this.selectedSort;
    let season = '';
    let seasonYear = 0;
    const category = this.selectedCategory;

    if (category === 'recent') {
      sort = sort || 'START_DATE_DESC';
    } else if (category === 'seasonal') {
      const now = new Date();
      const month = now.getMonth() + 1;
      // AniList seasons: WINTER (Dec-Feb), SPRING (Mar-May),
      // SUMMER (Jun-Aug), FALL (Sep-Nov)
      if (month >= 12 || month <= 2) {
        season = 'WINTER';
      } else if (month >= 3 && month <= 5) {
        season = 'SPRING';
      } else if (month >= 6 && month <= 8) {
        season = 'SUMMER';
      } else {
        season = 'FALL';
      }
      seasonYear = now.getFullYear();
      sort = sort || 'POPULARITY_DESC';
    } else if (category === 'popular') {
      sort = sort || 'POPULARITY_DESC';
    } else if (category === 'trending') {
      sort = sort || 'TRENDING_DESC';
    }

    return {
      genre: this.selectedGenre,
      sort,
      season,
      seasonYear,
      category
    };
  }

  search() {

    const query =
      this.searchText.trim();

    // Allow browse mode (no text) when a filter/category is active
    if (query.length < 3 && !this.hasActiveFilters) {
      this.animes = [];
      return;
    }

    this.page = 1;
    this.hasMore = true;

    const opts = this.resolveQueryOptions();

    this.router.navigate(
      ['/search'],
      {
        queryParams: {
          q: query || undefined,
          page: 1,
          genre: opts.genre || undefined,
          sort: opts.sort || undefined,
          category: opts.category || undefined
        }
      }
    );
  }

  performSearch(query: string, append = false) {

    const opts = this.resolveQueryOptions();
    const key = this.searchState.getCacheKey(
      query,
      this.page,
      opts.genre,
      opts.sort,
      opts.category
    );

    // 🔥 1. CHECK MEMORY CACHE FIRST
    if (this.searchState.cache.has(key)) {

      const cached = this.searchState.cache.get(key)!;

      this.animes = append
        ? [...this.animes, ...cached]
        : cached;

      // If a cached page returned fewer than a full page, stop.
      if (cached.length === 0) {
        this.hasMore = false;
      }

      return;
    }

    this.loading = !append;

    this.animeService.searchAnime(
      query,
      this.page,
      {
        genre: opts.genre,
        sort: opts.sort,
        season: opts.season,
        seasonYear: opts.seasonYear,
        category: opts.category
      }
    ).subscribe({
      next: (animes: Anime[]) => {

        this.searchState.cache.set(
          this.searchState.getCacheKey(
            query,
            this.page,
            opts.genre,
            opts.sort,
            opts.category
          ),
          animes
        );

        this.animes = append
          ? [...this.animes, ...animes]
          : animes;

        // 🔥 SAVE AFTER UI UPDATE
        setTimeout(() => {
          this.searchState.save(
            query,
            this.page,
            this.animes
          );
        });

        // Stop pagination if we got a short (final) page.
        if (animes.length < PAGE_SIZE) {
          this.hasMore = false;
        }

        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.isLoadingMore = false;
        this.hasMore = false;
        this.errorMessage = 'Failed to load results. Please try again.';
      }
    });
  }

  onSearch() {
    this.page = 1;
    this.searchSubject.next(this.searchText);
  }

  onFilterChange() {
    this.search();
  }

  clearFilters() {
    this.selectedGenre = '';
    this.selectedSort = '';
    this.selectedCategory = '';
    if (this.searchText.trim().length >= 3) {
      this.search();
    } else {
      this.animes = [];
    }
  }

  ngOnInit() {

    this.genres = Object.keys(
      this.genreService['genreColors']
    ).filter(g => g !== 'Default').sort();

    this.route.queryParams
      .subscribe(params => {

        const q = params['q'] || '';
        const page =
          Number(params['page']) || 1;
        const genre = params['genre'] || '';
        const sort = params['sort'] || '';
        const category = params['category'] || '';

        this.searchText = q;
        this.selectedGenre = genre;
        this.selectedSort = sort;
        this.selectedCategory = category;
        this.page = page;
        this.hasMore = true;

        if (q || genre || sort || category) {

          const key =
            this.searchState.getCacheKey(
              q,
              page,
              genre,
              sort,
              category
            );

          if (
            this.searchState.cache.has(key)
          ) {

            this.animes =
              this.searchState
                .cache
                .get(key)!;

            // Restore scroll position when returning via back button
            this.searchState.restoreScroll();

            return;
          }

          this.performSearch(q);
        } else {
          this.animes = [];
        }
      });

    this.searchSubject
      .pipe(
        debounceTime(800),
        distinctUntilChanged()
      )
      .subscribe(query => {

        query = query.trim();

        if (query.length < 3 && !this.hasActiveFilters) {
          this.animes = [];
          return;
        }

        this.page = 1;
        this.hasMore = true;

        const opts = this.resolveQueryOptions();

        this.router.navigate(
          ['/search'],
          {
            queryParams: {
              q: query || undefined,
              page: 1,
              genre: opts.genre || undefined,
              sort: opts.sort || undefined,
              category: opts.category || undefined
            }
          }
        );
      });
  }

  /**
   * Loads the next page of results when the "Load More" button is clicked.
   */
  loadMore(): void {
    if (!this.hasMore || this.loading || this.isLoadingMore) {
      return;
    }
    this.isLoadingMore = true;
    this.page++;

    const opts = this.resolveQueryOptions();

    this.animeService
      .searchAnime(
        this.searchText.trim(),
        this.page,
        {
          genre: opts.genre,
          sort: opts.sort,
          season: opts.season,
          seasonYear: opts.seasonYear,
          category: opts.category
        }
      )
      .subscribe({
        next: (animes: Anime[]) => {
          this.animes = [...this.animes, ...animes];
          this.isLoadingMore = false;
          if (animes.length < PAGE_SIZE) {
            this.hasMore = false;
          }
        },
        error: () => {
          this.isLoadingMore = false;
          this.hasMore = false;
        }
      });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.searchState.saveScroll(window.scrollY);
  }

}