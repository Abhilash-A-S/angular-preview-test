import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReviewTest } from './review-test';

describe('ReviewTest', () => {
  let component: ReviewTest;
  let fixture: ComponentFixture<ReviewTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReviewTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReviewTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
