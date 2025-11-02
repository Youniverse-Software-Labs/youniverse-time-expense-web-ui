import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceManagementComponentComponent } from './invoice-management-component.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('InvoiceManagementComponentComponent', () => {
  let component: InvoiceManagementComponentComponent;
  let fixture: ComponentFixture<InvoiceManagementComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        InvoiceManagementComponentComponent,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
    });
    fixture = TestBed.createComponent(InvoiceManagementComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
