import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewHistory } from './interview-history';

describe('InterviewHistory', () => {
  let component: InterviewHistory;
  let fixture: ComponentFixture<InterviewHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewHistory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
