import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentFormComponent } from './document-form.component';
import { provideMockStore } from '@ngrx/store/testing';
import { UtilsHttpService } from '../../core/utils-http.service';

describe('DocumentFormComponent', () => {
  let component: DocumentFormComponent;
  let fixture: ComponentFixture<DocumentFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [DocumentFormComponent],
      providers: [
        provideMockStore(),
        {
          provide: UtilsHttpService,
          useValue: {},
        },
      ],
    });
    fixture = TestBed.createComponent(DocumentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
