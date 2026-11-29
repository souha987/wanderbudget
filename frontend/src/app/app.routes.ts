import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DestinationsComponent } from './components/destinations/destinations.component';
import { VoyageFormComponent } from './components/voyage-form/voyage-form.component';
import { VoyageDetailComponent } from './components/voyage-detail/voyage-detail.component';
import { ServicesComponent } from './components/services/services.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'destinations', component: DestinationsComponent },
  { path: 'voyages', redirectTo: 'destinations', pathMatch: 'full' },
  { path: 'voyages/nouveau', component: VoyageFormComponent },
  { path: 'voyages/:id', component: VoyageDetailComponent },
  { path: 'voyages/:id/edit', component: VoyageFormComponent },
  { path: 'services', component: ServicesComponent },
  { path: '**', redirectTo: '' }
];
