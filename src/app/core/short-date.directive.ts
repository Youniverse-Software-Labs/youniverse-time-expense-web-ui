import { Directive, Input, ElementRef, OnInit } from '@angular/core';
import { Utilities } from './utilities';

@Directive({
  selector: '[shortDate]',
  standalone: true,
})
export class ShortDateDirective implements OnInit {
  @Input('shortDate') isoDate: string | undefined;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    if (this.isoDate) {
      const formattedDate = Utilities.fromIsoToCustomLocaleDate(this.isoDate);
      this.elementRef.nativeElement.textContent = formattedDate;
      this.elementRef.nativeElement.value = formattedDate;
    }
  }
}
