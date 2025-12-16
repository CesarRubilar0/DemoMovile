import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

import { Alumno } from '../models/alumno';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MuayThaiService {
  private readonly baseUrl = `${environment.apiBaseUrl}/alumnos`;
  private readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  listarAlumnos(): Observable<Alumno[]> {
    return this.http
      .get<Alumno[]>(this.baseUrl)
      .pipe(catchError((error) => this.handleError('listarAlumnos', error)));
  }

  obtenerAlumno(id: number): Observable<Alumno> {
    return this.http
      .get<Alumno>(`${this.baseUrl}/${id}`)
      .pipe(catchError((error) => this.handleError('obtenerAlumno', error)));
  }

  crearAlumno(alumno: Alumno): Observable<Alumno> {
    return this.http
      .post<Alumno>(this.baseUrl, alumno, this.httpOptions)
      .pipe(catchError((error) => this.handleError('crearAlumno', error)));
  }

  modificarAlumno(id: number, alumno: Alumno): Observable<Alumno> {
    return this.http
      .put<Alumno>(`${this.baseUrl}/${id}`, alumno, this.httpOptions)
      .pipe(catchError((error) => this.handleError('modificarAlumno', error)));
  }

  eliminarAlumno(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}/${id}`)
      .pipe(catchError((error) => this.handleError('eliminarAlumno', error)));
  }

  private handleError(operation: string, error: unknown) {
    const message = error instanceof HttpErrorResponse
      ? error.message
      : 'Error desconocido en la comunicacion con el servidor';

    return throwError(() => new Error(`Fallo en ${operation}: ${message}`));
  }
}
