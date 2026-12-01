import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Trackday } from '../trackday';
import { TrackdayData } from '../trackday-data';

@Component({
  imports: [DatePipe, CurrencyPipe],
  selector: 'app-trackday-list',
  styleUrl: './trackday-list.css',
  templateUrl: './trackday-list.html',
})
export class TrackdayList implements OnInit {
  private trackdayData: TrackdayData = inject(TrackdayData);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);

  trackdays: Trackday[] = [];

  private async getTrackdays(): Promise<void> {
    try {
      this.trackdays = await this.trackdayData.getTrackdays();
      console.log('Trackdays retrieved:', this.trackdays);
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error retrieving trackdays:', error);
    }
  }

  ngOnInit(): void {
    this.getTrackdays();
  }

  trackday: Trackday = {
    _id: '6730a1f2c4e5b8a9d0f12345',
    trackName: 'Mondello Park',
    date: '2026-03-14T09:00:00Z',
    organiser: 'Mondello Track Days',
    price: 195,
    spaces: 24,
    address: 'Donore, Naas, Co. Kildare',
    coords: [-6.7547, 53.2569]
  };
}
