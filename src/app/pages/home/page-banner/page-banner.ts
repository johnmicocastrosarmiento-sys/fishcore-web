
import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-page-banner',
  standalone: true,
  templateUrl: './page-banner.html',
})
export class PageBanner implements OnInit, OnDestroy {

  images: string[] = [
    '/assets/images/bfar-banner.png',
    '/assets/images/bfar-banner-2.png',
    '/assets/images/bfar-banner-3.png'
  ];

  currentSlide = 0;
  private slideInterval?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  nextSlide(): void {
    this.currentSlide =
      (this.currentSlide + 1) % this.images.length;

    this.resetAutoSlide();
  }

  previousSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.images.length) % this.images.length;

    this.resetAutoSlide();
  }

  
        startAutoSlide(): void {
        this.slideInterval = setInterval(() => {
            this.currentSlide =
            (this.currentSlide + 1) % this.images.length;
        }, 10000); // 10 seconds
        }


  stopAutoSlide(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  resetAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
