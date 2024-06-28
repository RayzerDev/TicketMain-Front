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
import {ReservationComponent} from "./reservation/reservation.component";
import {CreerEvenementComponent} from "./creer-evenement/creer-evenement.component";
import {authGuard} from "./services/auth.guard";
import {gestionnaireGuard} from "./services/gestionnaire.guard";
import {actifGuard} from "./services/actif.guard";

export const routes: Routes = [
  {path: '', redirectTo: 'accueil', pathMatch: 'full'},
  {path: 'accueil', component: AccueilComponent},
  {path: 'login', component: LoginComponent},
  {path: 'register', component: RegisterComponent},
  {path: 'profil', component: ProfilComponent, canActivate: [authGuard] },
  {path: 'clients', component: ClientsComponent, canActivate: [gestionnaireGuard] },
  {path: 'contact', component: ContactComponent},
  {path: 'aPropos', component: AproposComponent},
  {path: 'evenements', component: EvenementsComponent},
  {path: 'reserver/:id', component: ReserverComponent},
  {path: 'evenements/create', component: CreerEvenementComponent, canActivate: [gestionnaireGuard]},
  {path: 'evenements/:id', component: DetailsEvenementComponent, canActivate: [actifGuard]},
  {path: 'clients/:id', component: DetailsClientComponent, canActivate: [gestionnaireGuard]},
  {path: 'reservations/:id', component: ReservationComponent, canActivate: [actifGuard]},
  {path: '**', component: NotFoundComponent},
];
