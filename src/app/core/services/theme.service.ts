import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  isDarkMode = false;

  constructor() {
    this.isDarkMode =
      localStorage.getItem('theme') === 'dark';

    this.applyTheme();
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;

    localStorage.setItem(
      'theme',
      this.isDarkMode ? 'dark' : 'light'
    );

    this.applyTheme();
  }

  applyTheme() {
    document.body.classList.toggle(
      'dark-theme',
      this.isDarkMode
    );
    
    // Update theme-color meta tag for browser UI / notifications
    const themeColor = this.isDarkMode ? '#7c5cff' : '#D4A373';
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', themeColor);
    }
    
    // Add transition class for smooth theme switching
    document.body.classList.add('theme-transitioning');
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 500);
  }

  setTheme(value: boolean) {
    this.isDarkMode = value;

    localStorage.setItem(
      'theme',
      value ? 'dark' : 'light'
    );

    this.applyTheme();
  }
}