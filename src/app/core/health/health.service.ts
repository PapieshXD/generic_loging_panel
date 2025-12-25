import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type HealthResponse = { status: string; version?: string; time?: string };

@Injectable({ providedIn: 'root' })
export class HealthService {
  constructor(private http: HttpClient) {}

  ping(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>('/api/health');
  }
}
