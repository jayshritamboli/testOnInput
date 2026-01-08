import { Component, Input, OnInit } from '@angular/core';
import { Imobile } from '../modules/mobile';

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.scss']
})
export class MobileComponent implements OnInit {
  @Input() getMobileData !: Imobile
  constructor() { }

  ngOnInit(): void {
  }

}
