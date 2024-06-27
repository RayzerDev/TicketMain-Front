import {Component, OnInit} from '@angular/core';
import {EvenementService} from "../services/evenement.service";
import {AuthService} from "../services/auth.service";
import {Evenement} from "../models/evenement.model";
import {filter, Subscription} from "rxjs";
import {ANONYMOUS_USER} from "../models/user.model";
import {MatButton} from "@angular/material/button";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader} from "@angular/material/card";
import {MatChip} from "@angular/material/chips";
import {MatIcon} from "@angular/material/icon";
import {MatProgressSpinner} from "@angular/material/progress-spinner";

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatChip,
    MatIcon,
    MatProgressSpinner
  ],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css'
})
export class AccueilComponent implements OnInit{
  loading: boolean = true;
  evenements: Evenement[] = this.evenementService.evenementsValue;
  private evenementsSubscription: Subscription = new Subscription();

  constructor(protected evenementService: EvenementService,
              protected authService: AuthService) {}

  ngOnInit(): void {
    this.authService.loadUserFromLocalStorage();

    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))
      .subscribe(user => {

        this.evenementService.fetchEvenements().subscribe(evenements => {
          this.evenements = evenements
            .filter(evenement => new Date(evenement.date_event) > new Date())
            .slice(0, 6);
          this.loading = false;
        });
      });
  }

}
