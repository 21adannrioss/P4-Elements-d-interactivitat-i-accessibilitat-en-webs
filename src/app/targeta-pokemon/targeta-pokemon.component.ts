import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-targeta-pokemon',
  templateUrl: './targeta-pokemon.component.html',
  styleUrl: './targeta-pokemon.component.css',
})
export class TargetaPokemonComponent {
  // dades que arriben del pare
  nom = input.required<string>();
  tipus = input.required<string>();
  imatge = input.required<string>();
  activa = input(false);

  // avís cap al pare
  seleccionat = output<string>();

  seleccionar() {
    this.seleccionat.emit(this.nom());
  }
}