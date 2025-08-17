import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { ComingsoonComponent } from './comingsoon/comingsoon.component';
import { WindowsComponent } from './windows/windows.component';
import { DoorsComponent } from './doors/doors.component';
import { MirrorsComponent } from './mirrors/mirrors.component';
import { LedmirrorsComponent } from './ledmirrors/ledmirrors.component';
import { ShowerunitsComponent } from './showerunits/showerunits.component';
import { SecuritglassComponent } from './securitglass/securitglass.component';
import { KitchensComponent } from './kitchens/kitchens.component';

const routes: Routes = [
  {path:"" , redirectTo:"home", pathMatch:'full'},
  {path:"comingsoon", component:ComingsoonComponent,title:"WSS"},
  {path:"home", component:HomeComponent,title:"home"},

  {path:"Kitchens", component:KitchensComponent,title:"المطابخ"},
  {path:"Windows", component:WindowsComponent,title:"شبابيك الوميتال"},
  {path:"Doors", component:DoorsComponent,title:"أبواب الوميتال"},

  {path:"Mirrors", component:MirrorsComponent,title:"مرايات"},
  {path:"Ledmirrors", component:LedmirrorsComponent,title:"مرايات ليد"},
  {path:"Showerunits", component:ShowerunitsComponent,title:"وحدات شاور"},
  {path:"Securitglass", component:SecuritglassComponent,title:"زجاج سيكوريت"},


  {path:"aboutUs", component:AboutComponent,title:"about Us"},
  {path:"contactUs", component:ContactUsComponent,title:"contact Us"},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
