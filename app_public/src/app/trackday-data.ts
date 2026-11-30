import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Trackday, ApiResponse } from './trackday';

@Service()
export class TrackdayData {
  private http = inject(HttpClient);
  private apiBaseUrl = 'http://localhost:3000/api';

  public async getTrackdays(): Promise<Trackday[]> {
    const url = `${this.apiBaseUrl}/trackdays`;
    const response = await firstValueFrom(this.http.get<ApiResponse<Trackday[]>>(url));
    return response.data;
  }
}
