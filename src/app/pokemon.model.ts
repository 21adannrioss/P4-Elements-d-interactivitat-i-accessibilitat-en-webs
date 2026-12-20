export interface Pokemon {
  id: number;
  nom: string;
  tipus: string;
  descripcio: string;
  imatge: string;
  so: string;
}

export const POKEMONS: Pokemon[] = [
  {
    id: 1,
    nom: 'Bulbasaur',
    tipus: 'Planta',
    descripcio: 'Porta una llavor a l\'esquena que creix amb ell durant tota la vida.',
    imatge: 'imatges/1.png',
    so: 'sons/1.ogg',
  },
  {
    id: 4,
    nom: 'Charmander',
    tipus: 'Foc',
    descripcio: 'La flama de la seva cua indica si està sa i content.',
    imatge: 'imatges/4.png',
    so: 'sons/4.ogg',
  },
  {
    id: 7,
    nom: 'Squirtle',
    tipus: 'Aigua',
    descripcio: 'Es protegeix dins la closca i dispara raigs d\'aigua amb molta punteria.',
    imatge: 'imatges/7.png',
    so: 'sons/7.ogg',
  },
  {
    id: 25,
    nom: 'Pikachu',
    tipus: 'Elèctric',
    descripcio: 'Emmagatzema electricitat a les galtes i la deixa anar quan s\'enfada.',
    imatge: 'imatges/25.png',
    so: 'sons/25.ogg',
  },
  {
    id: 39,
    nom: 'Jigglypuff',
    tipus: 'Normal',
    descripcio: 'Canta una cançó que fa adormir qualsevol que l\'escolti.',
    imatge: 'imatges/39.png',
    so: 'sons/39.ogg',
  },
  {
    id: 94,
    nom: 'Gengar',
    tipus: 'Fantasma',
    descripcio: 'Se amaga a les ombres i fa baixar la temperatura de l\'habitació.',
    imatge: 'imatges/94.png',
    so: 'sons/94.ogg',
  },
  {
    id: 133,
    nom: 'Eevee',
    tipus: 'Normal',
    descripcio: 'Pot evolucionar de moltes maneres segons l\'entorn on viu.',
    imatge: 'imatges/133.png',
    so: 'sons/133.ogg',
  },
  {
    id: 143,
    nom: 'Snorlax',
    tipus: 'Normal',
    descripcio: 'Menja tot el dia i dorm quan s\'acaba de menjar. Res no el desperta.',
    imatge: 'imatges/143.png',
    so: 'sons/143.ogg',
  },
  {
    id: 150,
    nom: 'Mewtwo',
    tipus: 'Psíquic',
    descripcio: 'Va ser creat a partir d\'un laboratori i té un poder mental enorme.',
    imatge: 'imatges/150.png',
    so: 'sons/150.ogg',
  },
];