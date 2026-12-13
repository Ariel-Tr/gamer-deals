import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchGamesComponent } from './modules/pages/search-games/search-games.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchGamesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'gamer-deals';
}
