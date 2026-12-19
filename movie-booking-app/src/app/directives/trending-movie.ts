
import { Directive, ElementRef, Input, Renderer2, OnChanges } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie implements OnChanges {

  @Input() appTrendingMovie: number = 0;

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    if (this.appTrendingMovie >= 8.5) {
      this.renderer.setStyle(
        this.element.nativeElement,
        'border',
        '3px solid gold'
      );
    } else {
      this.renderer.removeStyle(
        this.element.nativeElement,
        'border'
      );
    }
  }
}
