import { Component, HostListener, ElementRef } from '@angular/core';
import { StorageService } from 'src/app/core/services/storage.service';
import { ThemeService } from 'src/app/core/services/theme.service';
import { ProfileService } from 'src/app/core/services/profile.service';

interface StreamingSite {
  name: string;
  url: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  username = 'Anime Fan';

  showMore = false;

  showStreamingMenu = false;

  avatar: string | null = null;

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
    public themeService: ThemeService,
    private storageService: StorageService,
    private profileService: ProfileService,
    private elementRef: ElementRef
  ) { }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    if (this.showMore) {
      const target = event.target as Node;
      const moreBtns: NodeListOf<Element> = this.elementRef.nativeElement.querySelectorAll('.more-btn');
      const moreMenu = this.elementRef.nativeElement.querySelector('.more-menu');
      
      const clickedMoreBtn = Array.from(moreBtns).some(btn => btn.contains(target));
      
      if (!clickedMoreBtn && moreMenu && !moreMenu.contains(target)) {
        this.showMore = false;
      }
    }

    if (this.showStreamingMenu) {
      const target = event.target as Node;
      const streamBtns: NodeListOf<Element> = this.elementRef.nativeElement.querySelectorAll('.stream-btn');
      const streamMenu = this.elementRef.nativeElement.querySelector('.stream-menu');
      
      const clickedStreamBtn = Array.from(streamBtns).some(btn => btn.contains(target));
      
      if (!clickedStreamBtn && streamMenu && !streamMenu.contains(target)) {
        this.showStreamingMenu = false;
      }
    }
  }

  toggleMoreMenu(): void {
    this.showMore = !this.showMore;
  }

  toggleStreamingMenu(): void {
    this.showStreamingMenu = !this.showStreamingMenu;
  }

  ngOnInit() {
    const profile =
      this.profileService.getProfile();

    this.username =
      profile.username;

    this.avatar =
      profile.avatar || '';
  }
}