
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../service/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly email = signal('');
  readonly password = signal('');
  readonly showPassword = signal(false);
  readonly error = signal<string | null>(null);
  readonly isLoading = signal(false);
  readonly currentYear = new Date().getFullYear();

  onLogin(): void {
  this.error.set(null);

  const credentials = {
    email: this.email().trim(),
    password: this.password()
  };

  if (!credentials.email || !credentials.password) {
    this.error.set('Please enter your email and password.');
    return;
  }

  this.isLoading.set(true);

  this.auth.login(credentials).subscribe({
    next: (user) => {
      this.isLoading.set(false);

      if (user.role === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else if (user.role === 'user') {
        this.router.navigate(['/user/dashboard']);
      } else {
        this.error.set('Invalid user role.');
      }
    },
    error: () => {
      this.isLoading.set(false);
      this.error.set('Invalid email or password.');
    }
  });
}
}
