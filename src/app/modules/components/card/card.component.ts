import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IGame } from '../../data/test.data';
import { Game } from '../../models/game.model';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
@Input() game :Game =new Game({
  id:0,
  title:'',
  normalPrice:0,
  salePrice:0,
  store:'',
} as IGame);



}
