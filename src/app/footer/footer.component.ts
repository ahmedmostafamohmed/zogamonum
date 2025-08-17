import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  constructor(private _Router: Router) {

  }
  openContactUs() {
    this._Router.navigate(["contactUs"])
  }
  // ------ Explore Section //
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
