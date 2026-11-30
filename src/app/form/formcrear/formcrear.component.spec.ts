import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormcrearComponent } from './formcrear.component';

describe('FormcrearComponent', () => {
  let component: FormcrearComponent;
  let fixture: ComponentFixture<FormcrearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormcrearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormcrearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
