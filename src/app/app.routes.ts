import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CountryPageComponent } from './pages/country-page/country-page.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'country-page/:countryCode', component: CountryPageComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // редирект на /home
  { path: '**', redirectTo: '/home' }, // catch-all
];
