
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
    { label: 'PROJECT DOCUMENTS', link: '/projDocument' },
    { label: 'FISHCORE PUBLICATION', link: '/fishcorePub' },
    { label: 'PRESS RELEASE', link: '/pressRelease' },
    { label: 'FISHCORE - VIDEOS', link: '/fishcoreVid' },
  ];

  opportunitiesOptions = [
    { label: 'SPECIAL BIDS AND AWARD COMITEE (SBAC)', link: '/sbac' },
    { label: 'JOB VACANCIES', link: '/jobVac' },
  ];

}
