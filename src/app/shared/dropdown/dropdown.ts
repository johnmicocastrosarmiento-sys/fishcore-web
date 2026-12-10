import { RouterLink, RouterLinkActive } from "@angular/router";
import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
    standalone: true,
    templateUrl: 'dropdown.html',
    imports: [RouterLink, RouterLinkActive],
    selector: 'dropdown'
})
export class dropdown {
    @Input() title = '';
    @Input() options: { label: string; link: string }[] = [];

    @Output() activeChange = new EventEmitter<boolean>();
}