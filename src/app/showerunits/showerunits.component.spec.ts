import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowerunitsComponent } from './showerunits.component';

describe('ShowerunitsComponent', () => {
  let component: ShowerunitsComponent;
  let fixture: ComponentFixture<ShowerunitsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ShowerunitsComponent]
    });
    fixture = TestBed.createComponent(ShowerunitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
