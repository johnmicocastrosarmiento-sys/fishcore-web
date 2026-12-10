
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.html'
})
export class Header {

  searchOpen = false;

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
  }

}
