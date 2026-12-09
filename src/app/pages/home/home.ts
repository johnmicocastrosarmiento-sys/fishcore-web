import { Component  } from "@angular/core";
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
export class Home{

}