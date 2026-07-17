import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'anime-tracker';

  onActivate(event: any) {
    // Scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
