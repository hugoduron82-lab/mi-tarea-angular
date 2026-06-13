import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { MainComponent } from './main/main';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, MainComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  contador = 0;

  incrementarContador() {
    this.contador++;
    console.log('AppComponent contador:', this.contador);
  }
}