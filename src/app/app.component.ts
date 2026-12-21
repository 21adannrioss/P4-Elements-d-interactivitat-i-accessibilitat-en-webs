import { Component, computed, signal } from '@angular/core';
import { Pokemon, POKEMONS } from './pokemon.model';
import { TargetaPokemonComponent } from './targeta-pokemon/targeta-pokemon.component';

@Component({
  selector: 'app-root',
  imports: [TargetaPokemonComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  pokemons: Pokemon[] = POKEMONS;
  maxEquip = 6;

  filtre = signal(''); // text del cercador
  triat = signal<Pokemon | null>(null); // Pokémon triat
  equip = signal<Pokemon[]>([]);
  menuObert = signal(false);

  // llista filtrada pel cercador
  pokemonsFiltrats = computed(() => {
    const text = this.filtre().toLowerCase();
    return this.pokemons.filter((p) => p.nom.toLowerCase().includes(text));
  });

  // s'executa quan el fill emet un esdeveniment
  mostrarPokemon(nom: string) {
    const trobat = this.pokemons.find((p) => p.nom === nom);
    this.triat.set(trobat ?? null);
  }

  estaAlEquip(pokemon: Pokemon): boolean {
    return this.equip().some((p) => p.id === pokemon.id);
  }

  equipPle(): boolean {
    return this.equip().length >= this.maxEquip;
  }

  afegirAlEquip(pokemon: Pokemon) {
    if (!this.estaAlEquip(pokemon) && !this.equipPle()) {
      this.equip.update((llista) => [...llista, pokemon]);
    }
  }

  treureDelEquip(pokemon: Pokemon) {
    this.equip.update((llista) => llista.filter((p) => p.id !== pokemon.id));
  }

  canviarMenu() {
    this.menuObert.update((obert) => !obert);
  }

  tancarMenu() {
    this.menuObert.set(false);
  }
}