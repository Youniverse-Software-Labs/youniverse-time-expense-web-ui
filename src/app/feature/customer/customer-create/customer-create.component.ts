import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CustomerCreateFacadeService } from './customer-create.service';
import { CustomerCreate } from '../../../core/model';
import { CustomerFormComponent } from '../customer-form/customer-form.component';

@Component({
  selector: 'tec-customer-create',
  templateUrl: './customer-create.component.html',
  styleUrls: ['./customer-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CustomerCreateFacadeService],
  standalone: true,
  imports: [CustomerFormComponent],
})
export class CustomerCreateComponent {
  constructor(private readonly service: CustomerCreateFacadeService) {}
  create(customer: CustomerCreate) {
    this.service.create(customer);
  }
}
