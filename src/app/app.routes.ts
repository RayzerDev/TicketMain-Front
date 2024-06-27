import { Routes } from '@angular/router';
import {AccueilComponent} from "./accueil/accueil.component";
import {LoginComponent} from "./login/login.component";
import {RegisterComponent} from "./register/register.component";
import {ProfilComponent} from "./profil/profil.component";
import {ContactComponent} from "./contact/contact.component";
import {AproposComponent} from "./apropos/apropos.component";
import {NotFoundComponent} from "./not-found/not-found.component";
import {ClientsComponent} from "./clients/clients.component";
import {DetailsClientComponent} from "./details-client/details-client.component";
import {EvenementsComponent} from "./evenements/evenements.component";
import {DetailsEvenementComponent} from "./details-evenement/details-evenement.component";
import {ReserverComponent} from "./reserver/reserver.component";

export const routes: Routes = [
  {path: '', redirectTo: 'accueil', pathMatch: 'full'},
  {path: 'accueil', component: AccueilComponent},
  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'profil', component: ProfilComponent},
  {path: 'clients', component: ClientsComponent },
  {path: 'contact', component: ContactComponent},
  {path: 'aPropos', component: AproposComponent},
  {path: 'evenements', component: EvenementsComponent},
  {path: 'evenements/:id', component: DetailsEvenementComponent},
  {path: 'clients/:id', component: DetailsClientComponent},
  {path: 'reserver/:id', component: ReserverComponent},
  {path: '**', component: NotFoundComponent},
];
