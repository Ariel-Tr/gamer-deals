import { Component, computed, OnInit, signal, Signal } from '@angular/core';
import { CardComponent } from '../../components/card/card.component';
import { GAMES } from '../../data/test.data';
import { Game } from '../../models/game.model';
import { searchClean } from '../../helpers/discount-queries.helper';

@Component({
  selector: 'app-search-games',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './search-games.component.html',
  styleUrl: './search-games.component.scss'
})
export class SearchGamesComponent implements OnInit {
games :Game[] = GAMES.map((game) => new Game(game));
onSale:Signal<boolean> =signal<boolean>(false)
search = signal<string>('');
filteredGames =computed(() =>{
  let games = this.games;
  if (this.onSale())games.filter(game => game.onSale)

return  searchClean(this.search(),this.games)

},
);
ngOnInit(): void {

}
}

