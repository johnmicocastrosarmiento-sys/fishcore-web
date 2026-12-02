import { Component, inject } from '@angular/core';
import { AuthService } from '../../../service/auth';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  private readonly auth = inject(AuthService);
private readonly router = inject(Router);
  onLogout(): void {
  this.auth.logout();
  this.router.navigate(['/login']);
}
}
