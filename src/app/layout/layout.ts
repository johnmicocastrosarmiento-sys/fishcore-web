
import { Component } from '@angular/core';
import { Footer } from '../shared/footer/footer';
import { Header } from '../shared/header/header';
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Footer, RouterOutlet],
  templateUrl: './layout.html',
})

export class Layout {}
