import { HttpErrorResponse, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';

export function httpOk<T>(body: T, status = 200): Observable<HttpEvent<T>> {
  return of(
    new HttpResponse<T>({
      status,
      body
    })
  );
}

export function httpError(status: number, message: string): Observable<never> {
  return throwError(
    () =>
      new HttpErrorResponse({
        status,
        statusText: message,
        error: { message }
      })
  );
}

export function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}