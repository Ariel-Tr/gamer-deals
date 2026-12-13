import { Component } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { GAMES } from '../../data/test.data';
import { Game } from '../../models/game.model';

@Component({
  selector: 'app-search-games',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './search-games.component.html',
  styleUrl: './search-games.component.scss'
})
export class SearchGamesComponent {
games :Game[] = GAMES.map((game) => new Game(game));
}
