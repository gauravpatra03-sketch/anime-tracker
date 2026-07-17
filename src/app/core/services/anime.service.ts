import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Anime } from 'src/app/models/anime.model';

@Injectable({
  providedIn: 'root'
})
export class AnimeService {

  private searchCache =
    new Map<string, Anime[]>();

  constructor(
    private http: HttpClient
  ) { }

  searchAnime(
    query: string,
    page: number = 1,
    options: {
      genre?: string;
      sort?: string;
      season?: string;
      seasonYear?: number;
      category?: string;
    } = {}
  ) {

    const queryText =
      query
        .trim()
        .toLowerCase();

    const genre =
      options.genre?.trim() || '';
    const sort =
      options.sort?.trim() || '';
    const season =
      options.season?.trim() || '';
    const seasonYear =
      options.seasonYear || 0;
    const category =
      options.category?.trim() || '';

    const cacheKey =
      `${queryText}-${page}-${genre}-${sort}-${season}-${seasonYear}-${category}`;

    if (
      this.searchCache.has(cacheKey)
    ) {
      return of(
        this.searchCache.get(cacheKey)!
      );
    }

    // Build the media filter arguments dynamically
    const filterArgs: string[] = [
      'type: ANIME'
    ];

    if (queryText) {
      filterArgs.push('search: $search');
    }

    if (genre) {
      filterArgs.push('genre_in: [$genre]');
    }

    if (season && seasonYear) {
      filterArgs.push('season: $season');
      filterArgs.push('seasonYear: $seasonYear');
    }

    const sortArg = sort
      ? `sort: ${sort}`
      : '';

    // Build variable declarations dynamically to only include used variables
    const varDeclarations: string[] = [];
    if (queryText) {
      varDeclarations.push('$search: String');
    }
    varDeclarations.push('$page: Int');
    if (genre) {
      varDeclarations.push('$genre: String');
    }
    if (season && seasonYear) {
      varDeclarations.push('$season: MediaSeason');
      varDeclarations.push('$seasonYear: Int');
    }

    const gqlQuery = `
    query (${varDeclarations.join(',\n      ')}) {
      Page(
        page: $page,
        perPage: 20
      ) {
        media(
          ${filterArgs.join('\n          ')}
          ${sortArg}
        ) {
          id
          title {
            romaji
            english
          }
          coverImage {
            large
          }
          episodes
          averageScore
        }
      }
    }
  `;

    const variables: any = {
      page: page
    };

    if (queryText) {
      variables.search = queryText;
    }

    if (genre) {
      variables.genre = genre;
    }

    if (season && seasonYear) {
      variables.season = season;
      variables.seasonYear = seasonYear;
    }

    return this.http.post<any>(
      'https://graphql.anilist.co',
      {
        query: gqlQuery,
        variables
      }
    ).pipe(

      map(response => {

        return (
          response.data.Page.media || []
        ) as Anime[];

      }),

      tap((animes: Anime[]) => {

        this.searchCache.set(
          cacheKey,
          animes
        );

        console.log(
          'Saved to cache:',
          cacheKey
        );

      })
    );
  }

  getAnimeById(
    id: number
  ) {

    const query = `
      query ($id: Int) {
        Media(
          id: $id,
          type: ANIME
        ) {
          id
          title {
            romaji
            english
          }
          description
          episodes
          averageScore
          coverImage {
            large
          }
          bannerImage
          genres
          status
        }
      }
    `;

    return this.http.post<any>(
      'https://graphql.anilist.co',
      {
        query,
        variables: {
          id: id
        }
      }
    );
  }
}
