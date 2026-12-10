
import { Component } from '@angular/core';

@Component({
  selector: 'app-announcement',
  standalone: true,
  templateUrl: './announcement.html'
})
export class Announcement {
  announcements = [
    {
      title: 'Lorem Ipsum',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    },
    {
      title: 'Lorem Ipsum',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    },
    {
      title: 'Lorem Ipsum',
      image: 'assets/images/sample image.jpg',
      description:
        'Lorem ipsum is standard dummy placeholder text used in graphic design, publishing, and web development to preview layouts and typography without distracting readers with meaningful copy.'
    }
  ];
}
