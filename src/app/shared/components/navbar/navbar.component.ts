import { Component, HostListener, ElementRef } from '@angular/core';
import { StorageService } from 'src/app/core/services/storage.service';
import { ThemeService } from 'src/app/core/services/theme.service';
import { ProfileService } from 'src/app/core/services/profile.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  username = 'Anime Fan';

  showMore = false;

  avatar: string | null = null;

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
      const moreBtn = this.elementRef.nativeElement.querySelector('.more-btn');
      const moreMenu = this.elementRef.nativeElement.querySelector('.more-menu');
      
      if (moreBtn && !moreBtn.contains(target) && moreMenu && !moreMenu.contains(target)) {
        this.showMore = false;
      }
    }
  }

  toggleMoreMenu(): void {
    this.showMore = !this.showMore;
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
