import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserRoleService {
  private isAdmin = false;

  setAdminStatus(isAdmin: boolean) {
    this.isAdmin = isAdmin;
  }

  isAdminUser(): boolean {
    return this.isAdmin;
  }

  constructor() {}
}
