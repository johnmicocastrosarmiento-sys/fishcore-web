
import { Component } from '@angular/core';

import { Header } from '../shared/header/header';

import { PageBanner } from '../pages/home/page-banner/page-banner';
import { Announcement } from '../pages/home/announcement/announcement';
import { AboutPreview } from '../pages/home/about-preview/about-preview';
import { LatestNews } from '../pages/home/latest-news/latest-news';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Header,
    PageBanner,
    Announcement,
    AboutPreview,
    LatestNews
  ],
  templateUrl: './layout.html'
})
export class Layout {}
