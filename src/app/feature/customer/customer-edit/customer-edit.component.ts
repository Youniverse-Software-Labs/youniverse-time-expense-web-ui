import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CustomerFormComponent } from '../customer-form/customer-form.component';
import { ConfirmDirective } from '../../../core/confirm.directive';
import { PushPipe } from '@ngrx/component';
import { CustomerEditService } from './customer-edit.service';
import { Customer, CustomerCreate } from '../../../core/model';

@Component({
  selector: 'tec-customer-edit',
  templateUrl: './customer-edit.component.html',
  styleUrls: ['./customer-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CustomerEditService],
  standalone: true,
  imports: [
    CommonModule,
    CustomerFormComponent,
    ConfirmDirective,
    PushPipe,
    RouterModule,
  ],
})
export class CustomerEditComponent implements OnInit {
  customer$ = this.service.activeCustomer$;
  constructor(
    private readonly route: ActivatedRoute,
    private readonly service: CustomerEditService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.service.setActiveId(params['id']);
    });
  }

  delete(customer: Customer) {
    this.service.delete(customer.id);
  }
  create(item: CustomerCreate) {
    this.service.create(item);
  }

  update(item: CustomerCreate) {
    this.service.update(item);
  }
}
