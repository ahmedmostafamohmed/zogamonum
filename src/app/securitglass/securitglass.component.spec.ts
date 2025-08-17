import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecuritglassComponent } from './securitglass.component';

describe('SecuritglassComponent', () => {
  let component: SecuritglassComponent;
  let fixture: ComponentFixture<SecuritglassComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SecuritglassComponent]
    });
    fixture = TestBed.createComponent(SecuritglassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
