import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { EpisodeNoteService } from '../../../core/services/episode-note.service';
import { EpisodeNote } from '../../../models/episode-note.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-episode-notes',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './episode-notes.component.html',
  styleUrls: ['./episode-notes.component.css']
})
export class EpisodeNotesComponent implements OnInit {
  @Input() animeId: number = 0;
  @Input() animeTitle: string = '';
  @Input() totalEpisodes: number = 0;

  notes: EpisodeNote[] = [];
  selectedEpisode: number = 1;
  noteText: string = '';
  rating: number = 0;
  editingNoteId: string | null = null;

  constructor(
    private episodeNoteService: EpisodeNoteService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.notes = this.episodeNoteService.getNotesByAnime(this.animeId);
  }

  onEpisodeChange(): void {
    const existingNote = this.episodeNoteService.getNote(this.animeId, this.selectedEpisode);
    if (existingNote) {
      this.noteText = existingNote.note;
      this.rating = existingNote.rating || 0;
      this.editingNoteId = existingNote.id;
    } else {
      this.noteText = '';
      this.rating = 0;
      this.editingNoteId = null;
    }
  }

  saveNote(): void {
    if (!this.noteText.trim()) {
      return;
    }

    if (this.editingNoteId) {
      this.episodeNoteService.updateNote(this.editingNoteId, this.noteText, this.rating);
    } else {
      this.episodeNoteService.addNote({
        animeId: this.animeId,
        animeTitle: this.animeTitle,
        episodeNumber: this.selectedEpisode,
        note: this.noteText,
        rating: this.rating || undefined
      });
    }

    this.loadNotes();
    this.noteText = '';
    this.rating = 0;
    this.editingNoteId = null;
    this.toastService.success('Note saved successfully!');
  }

  editNote(note: EpisodeNote): void {
    this.selectedEpisode = note.episodeNumber;
    this.noteText = note.note;
    this.rating = note.rating || 0;
    this.editingNoteId = note.id;
  }

  deleteNote(id: string): void {
    this.toastService.confirm('Are you sure you want to delete this note?').subscribe(result => {
      if (result) {
        this.episodeNoteService.deleteNote(id);
        this.loadNotes();
        if (this.editingNoteId === id) {
          this.noteText = '';
          this.rating = 0;
          this.editingNoteId = null;
        }
        this.toastService.success('Note deleted successfully!');
      }
    });
  }

  hasNote(episodeNumber: number): boolean {
    return this.notes.some(note => note.episodeNumber === episodeNumber);
  }

  getNoteForEpisode(episodeNumber: number): EpisodeNote | undefined {
    return this.notes.find(note => note.episodeNumber === episodeNumber);
  }

  getEpisodeRange(total: number): number[] {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
}
