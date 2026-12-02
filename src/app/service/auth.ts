import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { map, tap } from 'rxjs';
import { ApiService } from './api.service';
import {
  ApiUser,
  User,
  LoginCredentials
} from '../service/models/user-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  private readonly _currentUser = signal<User | null>(null);

  readonly currentUser = this._currentUser.asReadonly();

  readonly isAuthenticated = computed(() => this._currentUser() !== null);
  readonly userRole = computed(() => this._currentUser()?.role ?? null);
  readonly isAdmin = computed(() => this.userRole() === 'admin');
  readonly isUser = computed(() => this.userRole() === 'user');

  login(credentials: LoginCredentials) {
    return this.api.get<ApiUser[]>('users').pipe(
      map(users => {
        const foundUser = users.find(user =>
          user.email.toLowerCase() === credentials.email.toLowerCase() &&
          user.password === credentials.password &&
          user.status === 'active'
        );

        if (!foundUser) {
          throw new Error('Invalid email or password.');
        }

        const { password, status, ...safeUser } = foundUser;

        return safeUser as User;
      }),
      tap(user => {
        this._currentUser.set(user);
      })
    );
  }

  logout(): void {
    this._currentUser.set(null);
    this.router.navigate(['/login']);
  }
}