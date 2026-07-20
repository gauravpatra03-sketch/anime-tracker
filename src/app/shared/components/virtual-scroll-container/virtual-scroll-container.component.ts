import {
  Component,
  Input,
  ContentChild,
  TemplateRef,
  OnInit,
  OnChanges,
  SimpleChanges,
  ViewChild,
  Output,
  EventEmitter
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollingModule, CdkVirtualScrollViewport } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-virtual-scroll-container',
  standalone: true,
  imports: [CommonModule, ScrollingModule],
  templateUrl: './virtual-scroll-container.component.html',
  styleUrls: ['./virtual-scroll-container.component.css']
})
export class VirtualScrollContainerComponent implements OnInit, OnChanges {
  /** The full list of items to render virtually. */
  @Input() items: any[] = [];
  /** Fixed height of each row in pixels. */
  @Input() itemSize: number = 360;
  /** Number of extra rows rendered outside the viewport. */
  @Input() bufferSize: number = 5;
  /** Minimum buffer size in pixels. */
  @Input() minBufferPx: number = 300;
  /** Maximum buffer size in pixels. */
  @Input() maxBufferPx: number = 600;
  /** Orientation of the list. */
  @Input() orientation: 'vertical' | 'horizontal' = 'vertical';
  /** Number of items to display per row (for grid layout). */
  @Input() itemsPerRow: number = 1;
  /** Emitted when the user scrolls near the end of the list (for infinite loading). */
  @Output() endReached = new EventEmitter<void>();

  /** Optional template for rendering each item. Falls back to ng-content. */
  @ContentChild('itemTemplate', { static: false }) itemTemplate?: TemplateRef<any>;

  @ViewChild(CdkVirtualScrollViewport) viewport?: CdkVirtualScrollViewport;

  private endEmitted = false;

  constructor() {}

  ngOnInit(): void {
    this.resetEndState();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items']) {
      // Reset the end-reached guard whenever the list is replaced (new search).
      if (changes['items'].previousValue !== changes['items'].currentValue) {
        this.resetEndState();
      }
    }
  }

  private resetEndState(): void {
    this.endEmitted = false;
  }

  onScrolledIndexChange(index: number): void {
    if (!this.viewport || !this.items.length) {
      return;
    }
    const end = this.viewport.getRenderedRange().end;
    const total = this.items.length;
    // Emit when we are within one buffer of the end and haven't emitted yet.
    if (end >= total - this.bufferSize && !this.endEmitted) {
      this.endEmitted = true;
      this.endReached.emit();
    } else if (end < total - this.bufferSize) {
      // Allow re-triggering once the user scrolls back up.
      this.endEmitted = false;
    }
  }

  trackByIndex(index: number, item: any): number {
    return index;
  }

  /** Get items for a specific row (for grid layout) */
  getRowItems(rowIndex: number): any[] {
    if (this.itemsPerRow <= 1) {
      return [this.items[rowIndex]];
    }
    const start = rowIndex * this.itemsPerRow;
    return this.items.slice(start, start + this.itemsPerRow);
  }

  /** Get total number of rows */
  get totalRows(): number {
    if (this.itemsPerRow <= 1) {
      return this.items.length;
    }
    return Math.ceil(this.items.length / this.itemsPerRow);
  }
}
