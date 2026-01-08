import { Component } from '@angular/core';
import { TfamousAuthors } from './modules/card';
import { famousAuthors } from './componant/card';
import { Tmovie } from './modules/movie';
import { DISNEY_MOVIES } from './componant/movie';
import { mobileProducts } from './componant/mobile';
import { Imobile } from './modules/mobile';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'testOnInput';

  cardArr : Array<TfamousAuthors>=famousAuthors

  movieArr : Array<Tmovie>=DISNEY_MOVIES

  mobileArr : Array<Imobile>=mobileProducts

 

}
