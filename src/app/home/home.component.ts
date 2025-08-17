import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor( private _Router:Router){
    console.log("hi");

  }
    // ------ Services Section //
    windows(){
      this._Router.navigate(["Windows"]);
    }
    Doors(){
      this._Router.navigate(["Doors"]);
    }
    Kitchens(){
      this._Router.navigate(["Kitchens"]);
    }

    //-----------------
    Mirrors(){
      this._Router.navigate(["Mirrors"]);
    }
    Ledmirrors(){
      this._Router.navigate(["Ledmirrors"]);
    }
    Showerunits(){
      this._Router.navigate(["Showerunits"]);
    }
    Securitglass(){
      this._Router.navigate(["Securitglass"]);
    }

}
