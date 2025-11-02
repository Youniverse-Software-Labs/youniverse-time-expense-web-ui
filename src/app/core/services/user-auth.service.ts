import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  constructor(private http: HttpClient) {}

  private usersUrl = environment.apiUrl + '/users';

  loginUser() {
    return this.http.get(`${this.usersUrl}/login`);
  }
}
