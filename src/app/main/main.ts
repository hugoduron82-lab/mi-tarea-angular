import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class MainComponent {
  welcomeMessage = '¡Bienvenido a mi primer aplicación Angular!';
  description = 'Esta aplicación está compuesta por 3 componentes (Header, Main y Footer), cada uno con su propia lógica, estructura y estilos.';

  @Output() clickEnBoton = new EventEmitter<void>();

  buttonClicked() {
    this.clickEnBoton.emit();
    alert('¡Has interactuado con el componente principal!');
  }
}

