import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { FooterComponent } from './footer/footer.component';
import { ComingsoonComponent } from './comingsoon/comingsoon.component';
import { DotBreakPipe } from './dot-break.pipe';
import { BacktotopComponent } from './backtotop/backtotop.component';
import { WindowsComponent } from './windows/windows.component';
import { DoorsComponent } from './doors/doors.component';
import { MirrorsComponent } from './mirrors/mirrors.component';
import { LedmirrorsComponent } from './ledmirrors/ledmirrors.component';
import { ShowerunitsComponent } from './showerunits/showerunits.component';
import { SecuritglassComponent } from './securitglass/securitglass.component';
import { KitchensComponent } from './kitchens/kitchens.component';
import { LightboxModule } from 'ngx-lightbox';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    NavbarComponent,
    ContactUsComponent,
    FooterComponent,
    ComingsoonComponent,
    DotBreakPipe,
    BacktotopComponent,
    WindowsComponent,
    DoorsComponent,
    MirrorsComponent,
    LedmirrorsComponent,
    ShowerunitsComponent,
    SecuritglassComponent,
    KitchensComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LightboxModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
