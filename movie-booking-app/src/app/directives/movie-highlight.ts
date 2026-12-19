
import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
  standalone: true
})
export class MovieHighlight {

  private originalColor = '';

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {
    this.originalColor = getComputedStyle(
      this.element.nativeElement
    ).backgroundColor;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(
      this.element.nativeElement,
      'backgroundColor',
      '#e0f2fe'
    );
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.setStyle(
      this.element.nativeElement,
      'backgroundColor',
      this.originalColor
    );
  }
}
