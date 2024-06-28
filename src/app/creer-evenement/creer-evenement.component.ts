import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {AuthService} from "../services/auth.service";
import {ANONYMOUS_EVENEMENT, Evenement, EvenementUpdate} from "../models/evenement.model";
import {EvenementService} from "../services/evenement.service";
import {ANONYMOUS_USER, Client, User} from "../models/user.model";
import {Artiste} from "../models/artiste.model";
import {filter, Subscription} from "rxjs";
import {ArtisteService} from "../services/artiste.service";
import {ANONYMOUS_LIEU, Lieu} from "../models/lieu.model";
import {FormsModule} from "@angular/forms";
import {MatTab, MatTabGroup} from "@angular/material/tabs";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption, MatSelect} from "@angular/material/select";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {ANONYMOUS_PRIX} from "../models/prix.model";

@Component({
  selector: 'app-creer-evenement',
  standalone: true,
  imports: [
    FormsModule,
    MatTab,
    MatTabGroup,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatProgressSpinner
  ],
  templateUrl: './creer-evenement.component.html',
  styleUrl: './creer-evenement.component.css'
})
export class CreerEvenementComponent implements OnInit{

  evenement: Evenement = ANONYMOUS_EVENEMENT;
  user: User = this.authService.userValue;

  artistes: Artiste[] = this.artistesService.artistesValue;
  private artistesSubscription: Subscription = new Subscription();
  lieux: Lieu[] = this.evenementService.lieuxValue;
  private lieuxSubscription: Subscription = new Subscription();

  selectedArtists: boolean[] = new Array(this.artistes.length).fill(false);
  selectedLieu: number = -1;
  loading: boolean = false;

  constructor(protected router: Router,
              protected authService: AuthService,
              protected evenementService: EvenementService,
              protected artistesService: ArtisteService) {
  }


  ngOnInit() {
    this.authService.loadUserFromLocalStorage();

    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))
      .subscribe(user => {
        this.artistesService.fetchArtistes().subscribe(artistes => {
          this.artistes = artistes;
        });
        this.evenementService.fetchLieux().subscribe(lieux => {
          this.lieux = lieux;
        })
      });
  }

  creerEvenement() {
    let artistes: [number, number][] = [];
    for (let i = 0; i < this.selectedArtists.length; i++) {
      if (this.selectedArtists[i]) {
        artistes.push([this.artistes[i].id, i + 1]);
      }
    }
    console.log('artistes:', artistes);

    let evenement: EvenementUpdate = {
      id: 1000,
      titre: this.evenement.titre,
      type: this.evenement.type,
      description: this.evenement.description,
      date_event: this.evenement.date_event,
      lieu_id: this.selectedLieu,
      artistes: artistes,
      prix: [ANONYMOUS_PRIX]
    };

    console.log('evenement:', evenement);
    console.log('lieu:', this.selectedLieu);

    this.evenementService.creerEvenement(evenement).subscribe(() => {
      this.router.navigate(['/evenements']);
    });
  }

}
