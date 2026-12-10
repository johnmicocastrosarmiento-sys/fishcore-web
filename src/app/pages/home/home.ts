
import { Component, HostListener } from "@angular/core";

import { PageBanner } from './page-banner/page-banner';
import { Announcement } from './announcement/announcement';
import { AboutPreview } from './about-preview/about-preview';
import { LatestNews } from './latest-news/latest-news';

@Component({
  standalone: true,
  templateUrl: 'home.html',
  selector: 'home',
  imports: [
    PageBanner,
    Announcement,
    AboutPreview,
    LatestNews
  ]
})
export class Home {

  // Back to Top Button Visibility
  showBackToTop = false;

  // Detect Window Scroll
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 300;
  }

  // Scroll Back to Page Banner
  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

}
