
import { Component } from '@angular/core';

import { Header } from '../../../layout/header/header';

import { PageBanner } from './components/page-banner/page-banner';
import { Announcement } from './components/announcement/announcement';
import { AboutPreview } from './components/about-preview/about-preview';
import { LatestNews } from './components/latest-news/latest-news';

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
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
