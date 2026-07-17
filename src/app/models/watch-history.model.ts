export interface WatchHistoryEvent {
  id: string;
  animeId: number;
  animeTitle: string;
  animeImage?: string;
  eventType: 'added' | 'started' | 'progress' | 'completed' | 'dropped';
  episodeNumber?: number;
  totalEpisodes?: number;
  timestamp: Date;
  status?: string;
}