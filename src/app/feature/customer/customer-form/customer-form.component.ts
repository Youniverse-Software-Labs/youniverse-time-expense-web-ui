import { ChangeDetectionStrategy, Component, OnChanges } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { GenericContentFormComponent } from '../../../core/generic-content-form.component';
import { Customer, CustomerCreate } from '../../../core/model';
import { Utilities } from '../../../core/utilities';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tec-customer-form',
  templateUrl: './customer-form.component.html',
  styleUrls: ['./customer-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ConfirmDirective, CommonModule],
  standalone: true,
})
export class CustomerFormComponent
  extends GenericContentFormComponent<Customer, CustomerCreate>
  implements OnChanges
{
  constructor() {
    super();
  }

  override form = this.fb.group({
    name: ['', [Validators.required]],
    mail: ['', []],
    phone: ['', []],
    contactPerson: ['', []],
    customerNumber: ['', []],
    address: this.fb.group({
      street: ['', []],
      zipCode: ['', []],
      city: ['', []],
      country: ['', []],
    }),
    customerSince: [Utilities.getCurrentDate(), []],
  });
}
