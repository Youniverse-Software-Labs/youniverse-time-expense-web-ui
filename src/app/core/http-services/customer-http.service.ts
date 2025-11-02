import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BaseHttpService } from './base-http.service';
import { Customer, CustomerCreate } from '../model';

@Injectable({
  providedIn: 'root',
})
export class CustomerHttpService extends BaseHttpService<
  Customer,
  CustomerCreate
> {
  override readonly baseUrl = environment.apiUrl + '/customers';
}
