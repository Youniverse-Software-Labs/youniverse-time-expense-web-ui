import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BaseHttpService<T extends { id?: string }, CT> {
  readonly http = inject(HttpClient);
  protected baseUrl = '';

  create(item: CT): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}`, item);
  }

  get(id: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${id}`);
  }

  getAll(): Observable<T[]> {
    return this.http.get<T[]>(this.baseUrl);
  }

  remove(id: string): Observable<unknown> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  update(item: T): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${item.id}`, item);
  }
}
