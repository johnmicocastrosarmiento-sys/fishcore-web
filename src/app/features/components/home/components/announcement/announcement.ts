import { Component } from '@angular/core';

@Component({
    selector: 'app-announcement',
    standalone: true,
    templateUrl: './announcement.html',
    styleUrls: ['./announcement.css'],
})
export class Announcement {
    announcements = [
        {
            date: '2026-12-07',
            title: 'Fishcore Project Announcement',
            description: 'Important updates and announcements from the Fishcore project.',
        },
    ];
}