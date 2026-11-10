import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackdayList } from './trackday-list';

describe('TrackdayList', () => {
  let component: TrackdayList;
  let fixture: ComponentFixture<TrackdayList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackdayList],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackdayList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
