import { Component, OnInit } from '@angular/core';
import { StorageService } from 'src/app/core/services/storage.service';
import { Anime } from 'src/app/models/anime.model';
import { ToastService } from 'src/app/core/services/toast.service';


export interface StreamingSite {
  name: string;
  url: string;
}

@Component({
  selector: 'app-continue-watching',
  templateUrl: './continue-watching.component.html',
  styleUrls: ['./continue-watching.component.css']
})
export class ContinueWatchingComponent
implements OnInit {

  continueWatching: Anime[] = [];

  streamingSites: StreamingSite[] = [
    { name: 'Animepahe', url: 'https://animepahe.pw/' },
    { name: 'Mkissa', url: 'https://mkissa.to/anime' },
    { name: 'Allmanga', url: 'https://allmanga.to/anime' },
    { name: 'Reanime', url: 'https://reanime.to/home' },
    { name: 'Kuroanime', url: 'https://kuroanime.lol/' },
    { name: 'Kayoanime', url: 'https://kayoanime.com/' },
    { name: 'Anidb', url: 'https://anidb.app/home' },
    { name: 'Anibd', url: 'https://anibd.app/' },
    { name: 'Anizone', url: 'https://anizone.to/' },
    { name: 'Anikototv', url: 'https://anikototv.to/home' },
    { name: 'Anichi', url: 'https://anichi.to/home' },
    { name: 'Anisuge', url: 'https://anisuge.tv/home' },
    { name: 'Anixtv', url: 'https://anixtv.me/home' },
    { name: 'MuseAsia (YT)', url: 'https://www.youtube.com/@MuseAsia/channels' },
    { name: 'AniOneAsia (YT)', url: 'https://www.youtube.com/AniOneAsia/channels' },
    { name: 'ItsAnimeJP (YT)', url: 'https://www.youtube.com/@ItsAnimeJP' },
    { name: 'TropicsAnimeAsia (YT)', url: 'https://www.youtube.com/@TropicsAnimeAsia' }
  ];

  constructor(
    private storageService: StorageService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {

    this.continueWatching =
      this.storageService
        .getWatchlist()
        .filter(
          (anime: Anime) =>
            (anime.watchedEpisodes ?? 0) > 0 &&
            (anime.watchedEpisodes ?? 0)
            <
            (anime.episodes ?? 0)
        );
  }

  getAnimeTitle(anime: Anime): string {
    if (typeof anime.title === 'string') {
      return anime.title;
    }
    return anime.title?.english || anime.title?.romaji || 'Unknown';
  }

  openStreamingSite(event: Event, anime: Anime): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedUrl = selectElement.value;
    
    if (!selectedUrl) return;
    
    const site = this.streamingSites.find(s => s.url === selectedUrl);
    if (site) {
      const title = this.getAnimeTitle(anime);
      window.open(site.url, '_blank');
      this.toastService.info(`Opening ${site.name} - search for "${title}"`);
    }
    
    // Reset the select to default option
    selectElement.value = '';
  }
}
