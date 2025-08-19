import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllAdsComponent } from './view-all-ads-component';

describe('ViewAllAdsComponent', () => {
  let component: ViewAllAdsComponent;
  let fixture: ComponentFixture<ViewAllAdsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllAdsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewAllAdsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
