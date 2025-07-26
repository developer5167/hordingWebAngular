import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdReview } from './ad-review';

describe('AdReview', () => {
  let component: AdReview;
  let fixture: ComponentFixture<AdReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdReview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
