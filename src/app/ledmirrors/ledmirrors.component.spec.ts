import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LedmirrorsComponent } from './ledmirrors.component';

describe('LedmirrorsComponent', () => {
  let component: LedmirrorsComponent;
  let fixture: ComponentFixture<LedmirrorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LedmirrorsComponent]
    });
    fixture = TestBed.createComponent(LedmirrorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
