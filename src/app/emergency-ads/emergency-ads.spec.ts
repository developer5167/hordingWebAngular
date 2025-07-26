import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergencyAds } from './emergency-ads';

describe('EmergencyAds', () => {
  let component: EmergencyAds;
  let fixture: ComponentFixture<EmergencyAds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergencyAds]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmergencyAds);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
