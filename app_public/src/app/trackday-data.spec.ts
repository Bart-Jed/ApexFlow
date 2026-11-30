import { TestBed } from '@angular/core/testing';
import { TrackdayData } from './trackday-data';

describe('TrackdayData', () => {
  let service: TrackdayData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrackdayData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
