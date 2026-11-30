import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablapeliculafechaComponent } from './tablapeliculafecha.component';

describe('TablapeliculafechaComponent', () => {
  let component: TablapeliculafechaComponent;
  let fixture: ComponentFixture<TablapeliculafechaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablapeliculafechaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablapeliculafechaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
