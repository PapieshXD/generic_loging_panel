import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export type HealthDto = {
  status: string;
  version?: string;
  time?: string;
};

@Injectable({ providedIn: 'root' })
export class HealthService {
  constructor(private http: HttpClient) {}

  ping() {
    return this.http.get<HealthDto>('/api/health').pipe(
      tap({
        next: (res) => console.log('[HEALTH OK]', res),
        error: (err) => console.error('[HEALTH ERROR]', err),
      })
    );
  }
}
