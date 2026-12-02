import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-landing-page',
  styleUrl: './landing-page.scss',
  templateUrl: './landing-page.html',
})
export class LandingPage {
  readonly showPrivacyNotice = signal(true);
  readonly privacyAcknowledged = signal(false);
  readonly features = [
  {
    icon: '📊',
    title: 'Data Management',
    description: 'Organize and manage information in one centralized platform.'
  },
  {
    icon: '🔐',
    title: 'Secure Access',
    description: 'Role-based access control for different types of users.'
  },
  {
    icon: '📈',
    title: 'Monitoring',
    description: 'Monitor information and track important records.'
  }
];

  openPrivacyNotice():void {
    this.privacyAcknowledged.set(false);
    this.showPrivacyNotice.set(true);
  }
  closePrivacyNotice():void {
    this.showPrivacyNotice.set(false);
  }

}
