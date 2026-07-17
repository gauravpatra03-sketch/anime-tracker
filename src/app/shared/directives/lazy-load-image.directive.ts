import { Directive, Input, ElementRef, OnInit, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';

@Directive({
  selector: 'img[lazyLoad]',
  standalone: true
})
export class LazyLoadImageDirective implements OnInit, OnChanges {
  @Input() lazyLoad: string = '';
  @Input() placeholder: string = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="450"%3E%3Crect fill="%23f0f0f0" width="300" height="450"/%3E%3C/svg%3E';
  @Input() errorImage: string = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="450"%3E%3Crect fill="%23ff6b6b" width="300" height="450"/%3E%3C/svg%3E';
  @Input() threshold: number = 100;
  /** Emitted when the image finishes loading (or errors), so the host can hide its placeholder. */
  @Output() loaded = new EventEmitter<boolean>();

  private observer: IntersectionObserver | null = null;
  private loadedSrc: string = '';

  constructor(private el: ElementRef<HTMLImageElement>) {}

  ngOnInit(): void {
    // Set a lightweight placeholder immediately so layout is stable.
    if (!this.el.nativeElement.getAttribute('src')) {
      this.el.nativeElement.src = this.placeholder;
    }
    this.setupLazyLoading();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lazyLoad'] && this.lazyLoad && this.lazyLoad !== this.loadedSrc) {
      this.setupLazyLoading();
    }
  }

  private setupLazyLoading(): void {
    if (!this.lazyLoad) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      // Fallback for browsers that don't support IntersectionObserver
      this.loadImage();
      return;
    }

    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.loadImage();
            this.observer?.disconnect();
            this.observer = null;
          }
        });
      },
      {
        rootMargin: `${this.threshold}px`
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  private loadImage(): void {
    const img = new Image();

    img.onload = () => {
      this.loadedSrc = this.lazyLoad;
      this.el.nativeElement.src = this.lazyLoad;
      this.el.nativeElement.classList.add('lazy-loaded');
      this.loaded.emit(true);
    };

    img.onerror = () => {
      this.el.nativeElement.src = this.errorImage;
      this.el.nativeElement.classList.add('lazy-error');
      this.loaded.emit(false);
    };

    img.src = this.lazyLoad;
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
