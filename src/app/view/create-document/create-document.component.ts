import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { DocumentFormComponent } from '../document-form/document-form.component';
import { CreateDocument, DocumentResponse, Service } from '../../core/model';
import { NotificationService } from '../../core/notification.service';
import { environment } from '../../../environments/environment';

function getDocumentName($event: CreateDocument) {
  return $event.customer.name + '.pdf';
}

function toRowArray(services: Service[]): [] {
  const arrayOfArrays = services.map(({ service_name, service_amount }) => [
    service_name,
    service_amount,
  ]);
  return arrayOfArrays as [];
}

@Component({
  selector: 'tec-create-document',
  templateUrl: './create-document.component.html',
  styleUrls: ['./create-document.component.scss'],
  standalone: true,
  imports: [DocumentFormComponent],
})
export class CreateDocumentComponent {
  constructor(
    private http: HttpClient,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  create($event: CreateDocument) {
    $event.document_name = getDocumentName($event);
    $event.details = {
      suppressSumRow: !$event.include_subtotal,
      suppressTotalRow: !$event.include_total,
      suppressTaxesRow: !$event.include_taxes,
      document_name: $event.document_name,
      company_contact_person_id: $event.contact_person.id,
      due_date: 0,
      due_days: 31,
      type: $event.document_type,
      document_id: $event.document_id,
      company_contact_person:
        $event.contact_person.firstName + ' ' + $event.contact_person.lastName,
      hourlyRate: $event.hourly_rate,
      performance_period_start: $event.performance_period_start,
      performance_period_end: $event.performance_period_end,
    };
    if (
      $event.document_type === 'offer' ||
      $event.document_type === 'invoice'
    ) {
      $event.table = { rows: toRowArray($event.services) };
    } else if ($event.document_type === 'timesheet') {
      $event.table = { details_sheets: $event.timeExpenses };
    }
    const url = environment.invoice_apiUrl + 'pdf/' + $event.details.type;
    this.http.post(url, $event).subscribe(
      response => {
        const resp: DocumentResponse = response as DocumentResponse;
        this.notificationService.success(
          resp.document_name,
          'Dokument wurde erstellt'
        );
        this.router.navigate(['/younivoice']);
      },
      error => {
        // Handle any errors that occur during the request
        this.notificationService.error(error.message, '');
        console.error(error);
      }
    );
  }
}
