import { Component } from '@angular/core';
import { Router ,NavigationEnd  } from '@angular/router';


@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isHomePage: boolean = false;

  constructor(private _Router:Router){

    this._Router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isHomePage = this._Router.url === '/home';
      }
        });

  }

  ngOnInit(){

  }
  openContactUs(){
    this._Router.navigate(["contactUs"])
  }

}
