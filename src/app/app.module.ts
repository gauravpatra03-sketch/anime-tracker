import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgChartsModule } from 'ng2-charts';
import { MatIconModule } from '@angular/material/icon';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { AnimeCardComponent } from './shared/components/anime-card/anime-card.component';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { ProgressBarComponent } from './shared/components/progress-bar/progress-bar.component';
import { HomeComponent } from './features/home/home.component';
import { SearchComponent } from './features/search/search.component';
import { AnimeDetailsComponent } from './features/anime-details/anime-details.component';
import { TrackerComponent } from './features/tracker/tracker.component';
import { StatisticsComponent } from './features/statistics/statistics.component';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FavoritesComponent } from './features/favorites/favorites.component';
import { RecentlyViewedComponent } from './features/recently-viewed/recently-viewed.component';
import { ContinueWatchingComponent } from './features/continue-watching/continue-watching.component';
import { ProfileComponent } from './features/profile/profile.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { EmptyStateComponent } from './shared/components/empty-state/empty-state.component';
import { ErrorStateComponent } from './shared/components/error-state/error-state.component';
import { TooltipComponent } from './shared/components/tooltip/tooltip.component';
import { EpisodeNotesComponent } from './shared/components/episode-notes/episode-notes.component';
import { GenreDistributionComponent } from './shared/components/genre-distribution/genre-distribution.component';
import { WatchHistoryTimelineComponent } from './shared/components/watch-history-timeline/watch-history-timeline.component';
import { WatchTimeHeatmapComponent } from './shared/components/watch-time-heatmap/watch-time-heatmap.component';
import { VirtualScrollContainerComponent } from './shared/components/virtual-scroll-container/virtual-scroll-container.component';
import { LazyLoadImageDirective } from './shared/directives/lazy-load-image.directive';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    AnimeCardComponent,
    LoaderComponent,
    ProgressBarComponent,
    HomeComponent,
    SearchComponent,
    AnimeDetailsComponent,
    TrackerComponent,
    StatisticsComponent,
    FavoritesComponent,
    RecentlyViewedComponent,
    ContinueWatchingComponent,
    ProfileComponent,
    ToastComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    NgChartsModule,
    EmptyStateComponent,
    ErrorStateComponent,
    TooltipComponent,
    EpisodeNotesComponent,
    GenreDistributionComponent,
    WatchHistoryTimelineComponent,
    WatchTimeHeatmapComponent,
    VirtualScrollContainerComponent,
    LazyLoadImageDirective,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
