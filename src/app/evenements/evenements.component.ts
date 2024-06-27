import {Component, OnInit} from '@angular/core';
import {Evenement} from "../models/evenement.model";
import {filter, Subscription} from "rxjs";
import {EvenementService} from "../services/evenement.service";
import {AuthService} from "../services/auth.service";
import {Router} from "@angular/router";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader} from "@angular/material/card";
import {MatButton} from "@angular/material/button";
import {MatIconModule} from "@angular/material/icon";
import {Lieu} from "../models/lieu.model";
import {ANONYMOUS_USER} from "../models/user.model";
import {FormsModule} from "@angular/forms";
import {MatDialog} from "@angular/material/dialog";
import {SupprEvenementModalComponent} from "../suppr-evenement-modal/suppr-evenement-modal.component";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {MatChip} from "@angular/material/chips";

@Component({
  selector: 'app-evenements',
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatIconModule,
    FormsModule,
    MatProgressSpinner,
    MatChip
  ],
  templateUrl: './evenements.component.html',
  styleUrl: './evenements.component.css'
})
export class EvenementsComponent implements OnInit {
  loading: boolean = true;
  evenements: Evenement[] = this.evenementService.evenementsValue;
  private evenementsSubscription: Subscription = new Subscription();

  lieux: Lieu[] = this.evenementService.lieuxValue;
  private lieuxSubscription: Subscription = new Subscription();

  selectedType: string = "noFilter";
  selectedLieu: string = "noFilter";

  constructor(protected evenementService: EvenementService,
              protected authService: AuthService,
              protected router: Router,
              public dialog: MatDialog) {
  }

  ngOnInit(): void {
    this.authService.loadUserFromLocalStorage();

    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))
      .subscribe(user => {
        this.fetchEvenements()
        this.evenementService.fetchLieux().subscribe(lieux => {
          this.lieux = lieux;
          console.log(this.lieux)
        });
      });
  }

  supprimeEvenement(id: number): void {
    this.evenementService.supprimerEvenement(id).subscribe(() => {
      this.evenements = this.evenements.filter(evenement => evenement.id !== id);
    });
  }

  confirmeSupprime(id: number): void {
    const dialogRef = this.dialog.open(SupprEvenementModalComponent, {
      width: '250px',
      data: {id}
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.supprimeEvenement(id);
        console.log(id)
      }
    });
  }

  fetchEvenements(): void {
    this.evenementService.fetchEvenements(this.selectedType, this.selectedLieu).subscribe(evenements => {
      this.evenements = evenements;
      this.loading = false;
    });
  }
}
