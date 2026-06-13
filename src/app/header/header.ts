import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  title = 'Mi primer Aplicación con Angular';
  author = 'Hugo Duron';  // Cambia por tu nombre real
}