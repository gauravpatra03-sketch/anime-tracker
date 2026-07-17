import { Component, Input, HostListener } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  standalone: true,
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.css']
})
export class TooltipComponent {
  @Input() text: string = 'Tip';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() show: boolean = false;

  @HostListener('mouseenter')
  onMouseEnter() {
    this.show = true;
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.show = false;
  }

  @HostListener('click')
  onClick() {
    this.show = !this.show;
  }
}