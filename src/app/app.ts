import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingPage } from './component/landing-page/landing-page';
import { Login } from './component/login/login';

@Component({
  imports: [LandingPage, Login, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('app');
}
