import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sum',
  standalone: true,
})
/* Cumulates each rows summandID values for all rows. If conditionId given, only for rows with condition */
export class SumArrayPipe implements PipeTransform {
  transform(
    items: any[],
    summandId: string,
    conditionId?: string,
    conditionValue?: any
  ): number {
    return items
      ? items.reduce(
          (total, item) =>
            !conditionId ||
            (item[conditionId] !== '' &&
              ((item[conditionId] && conditionValue === undefined) ||
                item[conditionId] == conditionValue))
              ? total + (item[summandId] || 0)
              : total,
          0
        )
      : 0;
  }
}
