import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  constructor(private _Router: Router) {
    

  }

  // ------ Explore Section //
  openHome() {
    this._Router.navigate(["home"])
  }

  goHome() {
    this._Router.navigate(["home"]);
  }
  goAbout() {
    this._Router.navigate(["aboutUs"]);
  }
  

  // ------ Services Section //
  goKitchens() {
    this._Router.navigate(["Kitchens"]);
  }
  goWindows() {
    this._Router.navigate(["Windows"]);
  }
  goDoors() {
    this._Router.navigate(["Doors"]);
  }
  goMirrors() {
    this._Router.navigate(["Mirrors"]);
  }
  goShowerunits() {
    this._Router.navigate(["Showerunits"]);
  }
  goSecuritglass() {
    this._Router.navigate(["Securitglass"]);
  }

  
}
