import { Component, Input, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { StorageService } from 'src/app/core/services/storage.service';
import { Anime } from 'src/app/models/anime.model';
import { ToastService } from 'src/app/core/services/toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-anime-card',
  templateUrl: './anime-card.component.html',
  styleUrls: ['./anime-card.component.css']
})
export class AnimeCardComponent implements OnChanges, OnDestroy {

  @Input() anime!: Anime;
  @Input() index: number = 0;

  isFav = false;
  imageLoaded: boolean = false;
  private favoritesSubscription?: Subscription;

  constructor(
    private storageService: StorageService,
    private toastService: ToastService
  ) { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['anime'] && this.anime) {
      this.updateFavoriteStatus();
    }
  }

  ngOnInit() {
    this.updateFavoriteStatus();
  }

  ngOnDestroy() {
    if (this.favoritesSubscription) {
      this.favoritesSubscription.unsubscribe();
    }
  }

  private updateFavoriteStatus() {
    if (!this.anime) return;
    
    // Unsubscribe from previous subscription if exists
    if (this.favoritesSubscription) {
      this.favoritesSubscription.unsubscribe();
    }
    
    this.favoritesSubscription = this.storageService.favorites$.subscribe(favs => {
      this.isFav = favs.some((a: Anime) => a.id === this.anime.id);
    });
  }

  toggleFavorite(anime: Anime) {

    const wasFavorite =
      this.storageService
        .isFavorite(anime);

    this.storageService
      .toggleFavorite(anime);

    this.isFav =
      this.storageService
        .isFavorite(anime);

    const title =
      this.getTitle();

    if (!wasFavorite) {

      this.toastService.info(
        `${title} added to Favorites`
      );
    }
    else {

      this.toastService.warning(
        `${title} removed from Favorites`
      );
    }
  }

  getImage(): string {
    return (
      this.anime.coverImage?.large ||
      this.anime.image ||
      ''
    );
  }

  getTitle(): string {

    if (typeof this.anime.title === 'string') {
      return this.anime.title;
    }

    return (
      this.anime.title?.english ||
      this.anime.title?.romaji ||
      'Unknown'
    );
  }

  getAnimationDelay(): string {
    // Staggered animation: each card delays by 0.1s
    return `${this.index * 0.1}s`;
  }

  onImageLoad(): void {
    this.imageLoaded = true;
  }
}
