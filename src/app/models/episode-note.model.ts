export interface EpisodeNote {
  id: string;
  animeId: number;
  animeTitle: string;
  episodeNumber: number;
  note: string;
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
}