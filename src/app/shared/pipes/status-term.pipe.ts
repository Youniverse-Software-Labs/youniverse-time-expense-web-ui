import { Pipe, PipeTransform } from '@angular/core';
import { HolidayStatus } from '../../core/model';

@Pipe({
  name: 'statusTerm',
  standalone: true,
})
export class StatusTermPipe implements PipeTransform {
  transform(value: HolidayStatus): string {
    let icon = '';
    let term = '';

    switch (value) {
      case HolidayStatus.Pending:
        icon = '<i class="fas fa-hourglass-half"></i>'; //alt="Ausstehend"
        break;
      case HolidayStatus.Approved:
        icon = '<i class="fas fa-check-circle"></i>'; //alt="Genehmigt"
        break;
      case HolidayStatus.NationalHoliday:
        icon = '<i class="fas fa-gift"></i>'; //alt="NationalHoliday"
        break;
      case HolidayStatus.Rejected:
        icon = '<i class="fas fa-times-circle"></i>'; //alt="Abgelehnt"
        break;
      default:
        term = value;
    }

    return `${icon}`;
  }
}
