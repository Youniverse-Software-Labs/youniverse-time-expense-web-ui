import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'germanDateFormat',
})
export class GermanDateFormatPipe implements PipeTransform {
  transform(dateArray: number[] | null | undefined): string {
    if (!dateArray || dateArray.length !== 3) {
      return '-';
    }

    const [year, month, day] = dateArray;

    // Format the date into German date format
    const germanDateFormat = new Intl.DateTimeFormat('de-DE').format(
      new Date(year, month, day)
    );

    return germanDateFormat;
  }
}
