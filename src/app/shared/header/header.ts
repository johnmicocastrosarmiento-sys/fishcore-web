
import { Component } from '@angular/core';
<<<<<<< HEAD
import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';
=======
import { RouterLink, RouterLinkActive } from '@angular/router';
import { dropdown } from '../dropdown/dropdown';
import { NgClass } from '@angular/common';
>>>>>>> fe35c6c01e484ee314c3161d6fe14d4d5e5c2e55

@Component({
  selector: 'app-header',
  standalone: true,
<<<<<<< HEAD
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.html'
})
export class Header {

  searchOpen = false;
=======
  imports: [RouterLink, RouterLinkActive, dropdown, NgClass],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {

  searchOpen: boolean = false;

  // Active dropdown states
  resourcesActive = false;
  opportunitiesActive = false;
>>>>>>> fe35c6c01e484ee314c3161d6fe14d4d5e5c2e55

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
  }

<<<<<<< HEAD
}
=======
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
>>>>>>> fe35c6c01e484ee314c3161d6fe14d4d5e5c2e55
