import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent {
  @Input() type: string = 'card';
  @Input() count: number = 6;

  get skeletonArray(): number[] {
    return Array(this.count).fill(0);
  }

  getLineWidth(index: number): number {
    // Generate varied widths for text skeleton lines
    const widths = [100, 85, 90, 75, 95, 80, 88, 92];
    return widths[index % widths.length];
  }
}
