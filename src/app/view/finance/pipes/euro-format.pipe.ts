import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'euroFormat',
})
export class EuroFormatPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || isNaN(value)) {
      return '0.00 €';
    }

    // Convert cents to euros and format the result
    const euroValue = (value / 100).toFixed(2);
    const formattedEuroValue = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(parseFloat(euroValue));

    return formattedEuroValue;
  }
}
