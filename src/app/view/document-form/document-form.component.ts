import { ChangeDetectionStrategy, Component, OnChanges } from '@angular/core';
import {
  FormArray,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Observable, of } from 'rxjs';
import { Store } from '@ngrx/store';
import { map, switchMap } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { TimeExpenseSelectorComponent } from '../../time-expense-selector/time-expense-selector.component';
import { GenericContentFormComponent } from '../../core/generic-content-form.component';
import {
  CreateDocument,
  Customer,
  Document,
  Project,
  ProjectMember,
  Service,
  SubProject,
  TimeExpenseDetailsSheet,
} from '../../core/model';
import { Utilities } from '../../core/utilities';
import { CustomerActions } from '../../store/customer-store/customer.actions';
import { UtilsHttpService } from '../../core/utils-http.service';
import { selectAllCustomers } from '../../store/customer-store/customer.selectors';
import { selectSubProjects } from '../../store/sub-project-store/sub-project.selectors';
import { selectAllProjects } from '../../store/project-store/project.selectors';
import { selectAllProjectMembers } from '../../store/project-member-store/project-member.selectors';
import { SubProjectActions } from '../../store/sub-project-store/sub-project.actions';
import { ProjectActions } from '../../store/project-store/project.actions';
import { ProjectMemberActions } from '../../store/project-member-store/project-member.actions';
import { FilterArchivedPipe } from '../../shared/pipes/table-filter.pipe';
import { ConfirmDirective } from '../../core/confirm.directive';

@Component({
  selector: 'tec-document-form',
  templateUrl: './document-form.component.html',
  styleUrls: ['./document-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TimeExpenseSelectorComponent,
    FilterArchivedPipe,
    ConfirmDirective,
  ],
})
export class DocumentFormComponent
  extends GenericContentFormComponent<Document, CreateDocument>
  implements OnChanges
{
  subProject?: string;
  customers$: Observable<Customer[]>;
  subProject$: Observable<SubProject[]>;
  projects$: Observable<Project[]>;
  company_contacts$: Observable<ProjectMember[]>;

  startDate: string = Utilities.getFirstDayOfMonth();
  endDate: string = Utilities.getLastDayOfMonth();

  constructor(private store: Store, private http: UtilsHttpService) {
    super();
    this.customers$ = this.store.select(selectAllCustomers);
    this.subProject$ = this.store.select(selectSubProjects);
    this.projects$ = this.store.select(selectAllProjects);
    this.company_contacts$ = this.store.select(selectAllProjectMembers);
    this.store.dispatch(CustomerActions.loadCustomers());
    this.store.dispatch(SubProjectActions.loadSubProjects());
    this.store.dispatch(ProjectActions.loadProjects());
    this.store.dispatch(ProjectMemberActions.loadProjectMembers());
  }

  findCustomerById(customerId: string): Observable<Customer | undefined> {
    return this.customers$.pipe(
      // Use map to find the customer with the matching ID
      map(customers => customers.find(customer => customer.id === customerId))
    );
  }
  ngOnInit() {
    this.form = this.fb.group({
      contact_person: ['', [Validators.required]],
      customer: [''],
      subProject: [''],
      timeExpenses: [''],
      performance_period_start: new FormControl(this.startDate, []),
      performance_period_end: new FormControl(this.endDate, []),
      document_type: ['offer', []],
      include_total: [true, []],
      include_taxes: [true, []],
      include_subtotal: [true, []],
      hourly_rate: [105, []],
      services: this.fb.array([]), // Specify the type of FormArray as FormControl<Service | null>
    });

    // Subscribe to the form control changes and update the startDate and endDate variables accordingly
    this.form
      .get('performance_period_start')
      .valueChanges.subscribe((value: string) => {
        this.startDate = value;
      });

    this.form
      .get('performance_period_end')
      .valueChanges.subscribe((value: string) => {
        this.endDate = value;
      });

    this.form
      .get('subProject')
      .valueChanges.subscribe((subProjectId: string) => {
        // this.form.get('customer').set()
        this.subProject = subProjectId;
        let customer$ = this.subProject$.pipe(
          switchMap(subProjects => {
            console.log('id: ' + subProjectId);
            const matchingSubProject = subProjects.find(
              subProject => subProject.id === subProjectId
            );
            console.log('match: ' + matchingSubProject?.id);
            if (!matchingSubProject) return of(undefined); // Use 'of(undefined)' to emit 'undefined' when no match is found
            return this.projects$.pipe(
              map(projects => {
                console.log(
                  'match projectid: ' + matchingSubProject?.projectId
                );
                const matchingProject = projects.find(
                  project => project.id === matchingSubProject.projectId
                );
                console.log('match customer: ' + matchingProject?.customerId);
                return matchingProject ? matchingProject.customerId : undefined; // Return the customerId
              }),
              switchMap(customerId => {
                if (customerId === undefined) return of(undefined); // Handle the case where customerId is undefined
                return this.customers$.pipe(
                  map(customers => {
                    const matchingCustomer = customers.find(
                      customer => customer.id === customerId
                    );
                    return matchingCustomer ? matchingCustomer : undefined;
                  })
                );
              })
            );
          })
        );

        customer$.subscribe(customer => {
          this.form.get('customer').setValue(customer);
        });
      });
  }
  addService() {
    const serviceGroup = this.fb.group({
      service_name: '',
      service_amount: '',
    });
    this.serviceControls.push(serviceGroup);
  }
  get serviceControls(): FormArray {
    return this.form.get('services') as FormArray;
  }

  deleteService(i: number) {
    const servicesArray = this.form.get('services') as FormArray<
      FormControl<Service | null>
    >;
    servicesArray.removeAt(i);
  }

  protected readonly performance = performance;

  performancePeriodChanged() {
    console.log('performance period changed');
  }

  timeExpenseSelected($event: TimeExpenseDetailsSheet[]) {
    this.form.patchValue({ timeExpenses: $event });
  }

  protected readonly Utilities = Utilities;
}
