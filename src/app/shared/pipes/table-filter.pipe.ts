import { Pipe, PipeTransform } from '@angular/core';
import { SubProject, SubProjectTimeExpense } from '../../core/model';

@Pipe({
  name: 'filterArchived',
  standalone: true,
})
export class FilterArchivedPipe implements PipeTransform {
  transform(data: any[], includeArchived: boolean): any[] {
    return includeArchived ? data : data.filter(it => !it.archived);
  }
}

@Pipe({
  name: 'filterOverBooked',
  standalone: true,
})
export class FilterOverBookedPipe implements PipeTransform {
  transform(data: SubProject[], expense: SubProjectTimeExpense): SubProject[] {
    return data.filter(it => {
      if (expense.subProjectId == it.id && expense.durationInMinutes > 0)
        return true;
      var tracked = it.trackedMinutesTotal || 0;
      return !it.blockOnOverBudget || it.plannedMinutes > tracked;
    });
  }
}

@Pipe({
  name: 'filter',
  standalone: true,
})
//Pipe for filtering all table rows non-case-sensitive
export class TableFilterPipe implements PipeTransform {
  transform(items: any[], searchText: string): any[] {
    if (!items || !searchText) {
      return items;
    }
    return items.filter(item => {
      //Filter rows with matching values
      const data: { [key: string]: string } = item;
      return Object.values(data)
        .toString()
        .toLowerCase()
        .includes(searchText.toLowerCase());
    });
  }
}

@Pipe({
  name: 'filterHolidaysWithType',
  standalone: true,
})
export class FilterHolidaysWithTypePipe implements PipeTransform {
  transform(holidays: any[], typeToFilter: string): any[] {
    if (!holidays || !typeToFilter) {
      return [];
    }

    return holidays.filter(holiday => holiday.status === typeToFilter);
  }
}

@Pipe({
  name: 'filterHolidaysWithoutType',
  standalone: true,
})
export class FilterHolidaysWithoutTypePipe implements PipeTransform {
  transform(holidays: any[], typeToFilter: string): any[] {
    if (!holidays || !typeToFilter) {
      return [];
    }

    return holidays.filter(holiday => holiday.status !== typeToFilter);
  }
}
