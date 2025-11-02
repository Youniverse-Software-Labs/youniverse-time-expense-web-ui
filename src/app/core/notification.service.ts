import { Injectable, inject } from '@angular/core';
import { IndividualConfig, ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  activated = true;

  constructor(private toastr: ToastrService) {}

  success(message: string, title?: string): void {
    const config: Partial<IndividualConfig> = {
      timeOut: 1000,
      toastClass: 'tec-toastr-success',
      positionClass: 'tec-toastr-bottom',
    };
    this.activated && this.toastr.success(message, title, config);
  }

  error(message: string, title?: string): void {
    const config: Partial<IndividualConfig> = {
      timeOut: 4000,
      toastClass: 'tec-toastr-error',
      positionClass: 'tec-toastr-bottom',
    };
    this.activated && this.toastr.error(message, title, config);
  }

  info(message: string, title?: string): void {
    this.activated && this.toastr.info(message, title);
  }

  warning(message: string, title?: string): void {
    this.activated && this.toastr.warning(message, title);
  }
}
