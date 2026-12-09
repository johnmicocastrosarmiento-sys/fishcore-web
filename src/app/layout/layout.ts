
import { Component } from '@angular/core';

import { Header } from '../shared/header/header';

import { PageBanner } from '../pages/home/page-banner/page-banner';
import { Announcement } from '../pages/home/announcement/announcement';
import { AboutPreview } from '../pages/home/about-preview/about-preview';
import { LatestNews } from '../pages/home/latest-news/latest-news';
<<<<<<< HEAD
import{Footer} from'../shared/footer/footer';
=======
import { RouterOutlet } from '@angular/router';

>>>>>>> 17a7174290a466b5b94381f22dbfdab9a5cf3319
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Header,
    PageBanner,
    Announcement,
    AboutPreview,
<<<<<<< HEAD
    Footer,
    LatestNews
=======
    LatestNews,
    RouterOutlet
>>>>>>> 17a7174290a466b5b94381f22dbfdab9a5cf3319
  ],
  templateUrl: './layout.html'
})
export class Layout {}
