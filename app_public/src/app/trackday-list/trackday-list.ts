import { Component } from '@angular/core';

export interface Trackday {
  _id: string;
  trackName: string;
  date: string;
  organiser?: string;
  price: number;
  spaces: number;
  address?: string;
  coords?: number[];
}

@Component({
  imports: [],
  selector: 'app-trackday-list',
  styleUrl: './trackday-list.css',
  templateUrl: './trackday-list.html',
})
export class TrackdayList {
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
