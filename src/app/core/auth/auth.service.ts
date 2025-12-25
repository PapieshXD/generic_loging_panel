import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';

type LoginResponse = { token: string; user?: { email: string } };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly isAuthed$ = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>('/api/auth/login', { email, password }).pipe(
      tap(res => localStorage.setItem(this.tokenKey, res.token)),
      tap(() => this.isAuthed$.next(true)),
      map(() => true)
    );
  }
    register(email: string, password: string) {
    return this.http.post<{ id: number; email: string }>(
      '/api/auth/register',
      { email, password }
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isAuthed$.next(false);
  }

  token(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return this.isAuthed$.value;
  }

  authState$(): Observable<boolean> {
    return this.isAuthed$.asObservable();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
