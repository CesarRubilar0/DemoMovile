import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject, Observable, catchError, from, map, take, tap, throwError } from 'rxjs';

import { environment } from '../../environments/environment';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

interface RegisterRequest {
  nombre: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'auth_token';
  private readonly token$ = new BehaviorSubject<string | null>(null);
  private readonly isAdmin$ = new BehaviorSubject<boolean>(false);

  constructor(private http: HttpClient) {
    this.restoreToken();
  }

  login(credentials: LoginRequest): Observable<void> {
    return this.http
      .post<LoginResponse>(`${environment.apiBaseUrl}/auth/login`, credentials)
      .pipe(
        tap(async (res) => {
          const token = res?.token;
          if (!token) throw new Error('Token no recibido');
          await this.saveToken(token);
        }),
        map(() => void 0),
        catchError((error) => this.handleError('login', error))
      );
  }

  register(data: RegisterRequest): Observable<void> {
    return this.http
      .post<LoginResponse>(`${environment.apiBaseUrl}/auth/register`, data)
      .pipe(
        tap(async (res) => {
          const token = res?.token;
          if (!token) throw new Error('Token no recibido');
          await this.saveToken(token);
        }),
        map(() => void 0),
        catchError((error) => this.handleError('register', error))
      );
  }

  logout(): Observable<void> {
    return from(this.clearToken());
  }

  isLoggedIn(): Observable<boolean> {
    return this.token$.pipe(map((token) => !!token));
  }

  isAdmin(): Observable<boolean> {
    return this.isAdmin$.asObservable();
  }

  setAdmin(admin: boolean): void {
    this.isAdmin$.next(admin);
  }

  async getToken(): Promise<string | null> {
    const current = this.token$.getValue();
    if (current) return current;
    const { value } = await Preferences.get({ key: this.tokenKey });
    if (value) this.token$.next(value);
    return value ?? null;
  }

  private async saveToken(token: string): Promise<void> {
    await Preferences.set({ key: this.tokenKey, value: token });
    this.token$.next(token);
  }

  private async clearToken(): Promise<void> {
    await Preferences.remove({ key: this.tokenKey });
    this.token$.next(null);
  }

  private restoreToken(): void {
    from(Preferences.get({ key: this.tokenKey }))
      .pipe(take(1))
      .subscribe(({ value }) => {
        if (value) this.token$.next(value);
      });
  }

  private handleError(operation: string, error: unknown) {
    const message = error instanceof HttpErrorResponse ? error.message : 'Error en autenticacion';
    return throwError(() => new Error(`Fallo en ${operation}: ${message}`));
  }
}
