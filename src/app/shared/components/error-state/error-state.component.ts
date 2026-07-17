import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './error-state.component.html',
  styleUrls: ['./error-state.component.css']
})
export class ErrorStateComponent {
  @Input() icon: string = 'warning';
  @Input() title: string = 'Something went wrong';
  @Input() message: string = 'An error occurred while loading the data.';
  @Input() buttonText: string | null = 'Try Again';
  @Input() buttonLink: string | null = null;
  @Input() onRetry: (() => void) | null = null;
}