import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/user-store/user.selectors';

@Injectable({
  providedIn: 'root',
})
export class UserPermissionService {
  private roles: string[] = [];

  hasAdminPermission(): boolean {
    return this.roles.includes('Admin');
  }

  hasInvoicePermission(): boolean {
    return this.roles.includes('Invoice');
  }

  hasDeveloperPermission(): boolean {
    return this.roles.includes('Developer');
  }

  constructor(store: Store) {
    let localUser = store.select(selectUser);
    console.log('localUser', localUser);
    localUser.subscribe(user => {
      this.roles = user.roles;
    });
  }
}
