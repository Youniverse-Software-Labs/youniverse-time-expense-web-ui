import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TimeExpense, TimeExpenseDetailsSheet } from '../model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TimeExpenseHttpService {
  readonly http = inject(HttpClient);

  readonly baseUrl = environment.apiUrl + '/timeexpenses';

  getTimeExpense(
    projectMemberId: string,
    day: string
  ): Observable<TimeExpense> {
    return this.http.get<TimeExpense>(
      `${this.baseUrl}/${projectMemberId}/day/${day}`
    );
  }

  getTimeExpenses(
    subProjectID: string,
    start_day: string,
    end_day: string
  ): Observable<TimeExpenseDetailsSheet[]> {
    return this.http.get<TimeExpenseDetailsSheet[]>(
      `${this.baseUrl}/${subProjectID}/expenses/range/${start_day}/${end_day}`
    );
  }

  getTimeExpenseForCurrentUser(day: string): Observable<TimeExpense> {
    return this.http.get<TimeExpense>(`${this.baseUrl}/day/${day}`);
  }
}
