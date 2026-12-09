import { RouterLink } from "@angular/router";
import { Component, Input } from "@angular/core";
@Component({
    standalone: true,
    templateUrl: 'dropdown.html',
    imports: [ RouterLink ],
    selector: 'dropdown'
})
export class dropdown{
    @Input() title = '';
    @Input() options: { label: string; link: string }[] = [];
}