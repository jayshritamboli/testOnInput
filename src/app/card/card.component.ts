import { Component, Input, OnInit } from '@angular/core';
import { TfamousAuthors } from '../modules/card';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  @Input() card !:TfamousAuthors

  constructor() { }

  ngOnInit(): void {
  }

}
