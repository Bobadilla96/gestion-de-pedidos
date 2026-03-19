import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, of, throwError } from 'rxjs';
import { MOCK_USERS } from '../../mocks/users.mock';
import { AuthResponse, PublicUser, User, UserRole } from '../models/user.model';

interface TokenPayload {
  userId: number;
  role: UserRole;
  exp: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'gp_orders_token';
  private readonly currentUserSubject = new BehaviorSubject<PublicUser | null>(this.readUserFromToken());

  readonly currentUser$ = this.currentUserSubject.asObservable();

  login(email: string, password: string): Observable<AuthResponse> {
    const user = MOCK_USERS.find((candidate) => candidate.email === email && candidate.password === password);

    if (!user) {
      return throwError(() => new Error('Credenciales invalidas'));
    }

    const token = this.createToken(user);
    const publicUser = this.toPublicUser(user);

    localStorage.setItem(this.storageKey, token);
    this.currentUserSubject.next(publicUser);

    return of({ user: publicUser, token }).pipe(delay(300));
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): PublicUser | null {
    const currentUser = this.currentUserSubject.value;
    if (currentUser) {
      return currentUser;
    }

    const userFromToken = this.readUserFromToken();
    this.currentUserSubject.next(userFromToken);
    return userFromToken;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  hasRole(role: UserRole): boolean {
    return this.getCurrentUser()?.role === role;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const role = this.getCurrentUser()?.role;
    return role ? roles.includes(role) : false;
  }

  private toPublicUser(user: User): PublicUser {
    const { password, ...publicUser } = user;
    return publicUser;
  }

  private createToken(user: User): string {
    const payload: TokenPayload = {
      userId: user.id,
      role: user.role,
      exp: Date.now() + 1000 * 60 * 60 * 8
    };

    return btoa(JSON.stringify(payload));
  }

  private readUserFromToken(): PublicUser | null {
    const token = localStorage.getItem(this.storageKey);
    if (!token) {
      return null;
    }

    try {
      const payload = JSON.parse(atob(token)) as TokenPayload;
      if (payload.exp < Date.now()) {
        this.logout();
        return null;
      }

      const user = MOCK_USERS.find((candidate) => candidate.id === payload.userId);
      return user ? this.toPublicUser(user) : null;
    } catch {
      this.logout();
      return null;
    }
  }
}
