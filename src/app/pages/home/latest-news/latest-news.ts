
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-latest-news',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './latest-news.html'
})
export class LatestNews {
  news = [
    {
      title: 'Workshop',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    },
    {
      title: 'Workshop',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    },
    {
      title: 'Workshop',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    }
  ];
}
