import { Routes } from '@angular/router';
import { HeroComponent } from './hero/hero';
import { ServicesComponent } from './services/services';
import { ContactComponent } from './contact/contact';
import { AboutComponent } from './about/about';

export const routes: Routes = [
  { path: '', component: HeroComponent }, // Home (contains Booking)
  { path: 'menu', component: ServicesComponent }, // Menu (Dynamic Items)
  { path: 'about', component: AboutComponent }, // About (Info)
  { path: 'contact', component: ContactComponent } // Contact (Details)
];