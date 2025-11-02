import {
  Component,
  inject,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { GenericContentFormComponent } from '../../../core/generic-content-form.component';
import { InvoiceItem } from '../../../core/models/invoice/invoice';
import { Utilities } from '../../../core/utilities';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { TimeSheetCalendarComponent } from '../../../shared/time-sheet-calendar/time-sheet-calendar.component';
import { ProjectSignalStore } from '../../../store/project-signal-store/project.signal-store';
import { SubProject } from '../../../core/model';
import { CurrencyPipe, DecimalPipe, KeyValuePipe } from '@angular/common';
import { InvoiceHttpService } from '../../../core/http-services/invoice-http.service';
import { debounceTime, distinctUntilChanged, first } from 'rxjs';
import { BillingItemsViewComponent } from '../billing-items-view/billing-items-view.component';
import { Router } from '@angular/router';
import {
  Billing,
  BillingCreate,
} from '../../../core/models/invoice/billing.models';

@Component({
  selector: 'tec-billing-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TimeSheetCalendarComponent,
    CurrencyPipe,
    DecimalPipe,
    KeyValuePipe,
    BillingItemsViewComponent,
  ],
  templateUrl: './billing-form.component.html',
  styleUrl: './billing-form.component.scss',
})
export class BillingFormComponent
  extends GenericContentFormComponent<Billing, BillingCreate>
  implements OnInit
{
  readonly projectStore = inject(ProjectSignalStore);
  readonly invoiceHttpService = inject(InvoiceHttpService);
  readonly router = inject(Router);

  override form = this.fb.group({
    startDate: [Utilities.getFirstDayOfLastMonth(), [Validators.required]],
    endDate: [Utilities.getLastDayOfLastMonth(), [Validators.required]],
    projectId: [],
    subProjects: this.fb.group({}),
    items: [[] as InvoiceItem[], []],
    dueDate: [14, [Validators.required]],
  });

  subProjects: WritableSignal<SubProject[]> = signal([]);
  items: WritableSignal<InvoiceItem[]> = signal([]);

  ngOnInit() {
    this.form.controls['subProjects'].valueChanges
      .pipe(debounceTime(350), distinctUntilChanged())
      .subscribe(_ => this.refreshInvoiceItems());

    this.form.controls['projectId'].valueChanges.subscribe(p => {
      const subProjectGroup = <FormGroup>this.form.get('subProjects');
      Object.keys(subProjectGroup.controls).forEach(key =>
        subProjectGroup.removeControl(key)
      );

      this.projectStore
        .entityMap()
        [p].subProjects.filter(s => !s.archived)
        ?.map(p =>
          subProjectGroup.addControl(
            p.id,
            new FormControl(p.rateAmount != null)
          )
        );

      this.subProjects.set(
        this.projectStore.entityMap()[p].subProjects.filter(s => !s.archived) ??
          []
      );
    });
  }

  refreshInvoiceItems() {
    const checkedSubProjects = Object.keys(
      this.form.controls.subProjects.getRawValue()
    )
      .filter(key => this.form.controls.subProjects.get(key)?.value)
      .map(key => key);

    this.invoiceHttpService
      .getInvoiceItems(
        checkedSubProjects,
        this.form.controls.startDate.value,
        this.form.controls.endDate.value
      )
      .pipe(first())
      .subscribe(response => {
        console.log('ITEMS', response);
        this.items.set(response.invoiceItems);
      });
  }

  cancelCreateInvoice() {
    this.router.navigate(['/billing']);
  }

  override submitForm() {
    const formValues = this.form.getRawValue();
    const checkedSubProjects = Object.keys(
      this.form.controls.subProjects.getRawValue()
    )
      .filter(key => this.form.controls.subProjects.get(key)?.value)
      .map(key => key);

    this.createEvent.emit({
      dueInDays: formValues.dueDate,
      performancePeriodStart: formValues.startDate,
      performancePeriodEnd: formValues.endDate,
      projectId: Number(formValues.projectId),
      subProjectIds: checkedSubProjects.map(s => Number(s)),
      items: this.items(),
    });
  }
}
