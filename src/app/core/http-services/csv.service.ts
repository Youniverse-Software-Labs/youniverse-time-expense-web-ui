import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CsvService {
  readonly http = inject(HttpClient);

  projectMonthly(): Observable<string> {
    return this.http.get(environment.apiUrl + '/report/project/monthly', {
      responseType: 'text',
    });
  }

  perWorkerMonthly(): Observable<string> {
    return this.http.get(environment.apiUrl + '/report/worker/monthly', {
      responseType: 'text',
    });
  }
}
