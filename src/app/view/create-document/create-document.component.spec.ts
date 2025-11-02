import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDocumentComponent } from './create-document.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NotificationService } from '../../core/notification.service';
import { provideMockStore } from '@ngrx/store/testing';

describe('CreateDocumentComponent', () => {
  let component: CreateDocumentComponent;
  let fixture: ComponentFixture<CreateDocumentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CreateDocumentComponent, HttpClientTestingModule],
      providers: [
        {
          provide: NotificationService,
          useValue: {},
        },
        provideMockStore(),
      ],
    });
    fixture = TestBed.createComponent(CreateDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
