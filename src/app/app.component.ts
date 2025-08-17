import { Component } from '@angular/core';
// @ts-ignore
import { WOW } from 'wowjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  constructor() {
  }
  ngOnInit() {
    // 2. Initialize WOW هنا
    new WOW.WOW({
      live: true,
      mobile: true,
      offset: 200
    }).init();
  }
}
