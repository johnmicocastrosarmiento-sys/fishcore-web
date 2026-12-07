import { Component } from '@angular/core';

@Component({
  selector: 'app-latest-news',
  standalone: true,
  imports: [],
  templateUrl: './latest-news.html',
  styleUrls: ['./latest-news.css'],
})
export class LatestNews {
    news = [
        {
            image: 'assets/images/news1.jpg',
            date: '2026-12-07',
            title: 'Fishcore Project Updates',
            description: 'Discover the latest features and improvements in the Fishcore project.',
        }
    ]
}