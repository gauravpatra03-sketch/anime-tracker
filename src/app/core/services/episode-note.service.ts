import { Injectable } from '@angular/core';
import { EpisodeNote } from '../../models/episode-note.model';

@Injectable({
  providedIn: 'root'
})
export class EpisodeNoteService {
  private notes: EpisodeNote[] = [];

  constructor() {
    this.loadNotes();
  }

  private loadNotes(): void {
    const stored = localStorage.getItem('episodeNotes');
    if (stored) {
      const parsed = JSON.parse(stored);
      this.notes = parsed.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt)
      }));
    }
  }

  private saveNotes(): void {
    localStorage.setItem('episodeNotes', JSON.stringify(this.notes));
  }

  getNotesByAnime(animeId: number): EpisodeNote[] {
    return this.notes
      .filter(note => note.animeId === animeId)
      .sort((a, b) => a.episodeNumber - b.episodeNumber);
  }

  getNote(animeId: number, episodeNumber: number): EpisodeNote | undefined {
    return this.notes.find(
      note => note.animeId === animeId && note.episodeNumber === episodeNumber
    );
  }

  addNote(note: Omit<EpisodeNote, 'id' | 'createdAt' | 'updatedAt'>): EpisodeNote {
    const newNote: EpisodeNote = {
      ...note,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.notes.push(newNote);
    this.saveNotes();
    return newNote;
  }

  updateNote(id: string, noteText: string, rating?: number): void {
    const note = this.notes.find(n => n.id === id);
    if (note) {
      note.note = noteText;
      if (rating !== undefined) {
        note.rating = rating;
      }
      note.updatedAt = new Date();
      this.saveNotes();
    }
  }

  deleteNote(id: string): void {
    this.notes = this.notes.filter(n => n.id !== id);
    this.saveNotes();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}