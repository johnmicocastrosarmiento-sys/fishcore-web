
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';
import { dropdown } from '../dropdown/dropdown';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    dropdown,
    NgClass
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  searchOpen = false;

  // Active dropdown states
  resourcesActive = false;
  opportunitiesActive = false;

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
  }

  resourceOptions = [
    { label: 'press release', link: '/pressRelease' },
    { label: 'fishcore publication', link: '/fishcorePub' },
    { label: 'project documents', link: '/projDocument' },
    { label: 'fishcore videos', link: '/fishcoreVid' },
  ];

  opportunitiesOptions = [
    { label: 'special bids and award comitee (SBAC)', link: '/sbac' },
    { label: 'job vacancies', link: '/jobVac' },
  ];

}
