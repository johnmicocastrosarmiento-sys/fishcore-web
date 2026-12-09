import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { dropdown } from '../dropdown/dropdown';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, dropdown],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {

  searchOpen: boolean = false;

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
  }

  resourceOptions = [
    { label: 'press release', link: '/pressRelease' },
    { label: 'fishcore publication', link: '/fishcorePub' },
    { label: 'document', link: '/pressRelease' },
    { label: 'fishcore videos', link: '/fishcoreVid' },
  ];

}