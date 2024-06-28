import {Component, OnInit} from '@angular/core';
import {EvenementService} from "../services/evenement.service";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, Subscription} from "rxjs";
import {ANONYMOUS_USER, User} from "../models/user.model";
import {AuthService} from "../services/auth.service";
import {ANONYMOUS_EVENEMENT, Evenement, EvenementUpdate} from "../models/evenement.model";
import {MatButton} from "@angular/material/button";
import {FormsModule} from "@angular/forms";
import {Artiste} from "../models/artiste.model";
import {Prix} from "../models/prix.model";
import {ArtisteService} from "../services/artiste.service";
import {MatIcon} from "@angular/material/icon";
import {SupprEvenementModalComponent} from "../suppr-evenement-modal/suppr-evenement-modal.component";
import {MatDialog} from "@angular/material/dialog";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {MatFormField, MatHint, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption} from "@angular/material/autocomplete";
import {MatSelect} from "@angular/material/select";
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from "@angular/material/datepicker";
import {MatTab, MatTabGroup} from "@angular/material/tabs";

@Component({
  selector: 'app-details-evenement',
  standalone: true,
  imports: [
    MatButton,
    FormsModule,
    MatIcon,
    MatProgressSpinner,
    MatFormField,
    MatLabel,
    MatInput,
    MatOption,
    MatSelect,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker,
    MatHint,
    MatTab,
    MatTabGroup
  ],
  templateUrl: './details-evenement.component.html',
  styleUrl: './details-evenement.component.css'
})
export class DetailsEvenementComponent implements OnInit {
  user: User = this.authService.userValue;

  evenement: Evenement = this.evenementService.evenementSeulValue;
  formEvenement: Evenement = ANONYMOUS_EVENEMENT;
  private evenementSubscription: Subscription = new Subscription();
  artistes: Artiste[] = this.artistesService.artistesValue;
  private artistesSubscription: Subscription = new Subscription();

  protected id: number = -1;
  protected isModifOpen: boolean = false;

  categoriePrix="";
  nombrePrix=-1;
  valeurPrix=-1;
  recupArtiste = "";

  constructor(protected evenementService: EvenementService,
              protected authService: AuthService,
              protected artistesService: ArtisteService,
              protected router: Router,
              private route: ActivatedRoute,
              public dialog: MatDialog) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
    });
    this.authService.loadUserFromLocalStorage();

    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))
      .subscribe(user => {
        this.fetchEvenement()
      });
  }

  fetchEvenement() {
    this.evenementService.fetchEvenement(this.id).subscribe(evenement => {
      this.evenement = evenement;
      this.formEvenement = {...this.evenement};
    });
    this.artistesService.fetchArtistes().subscribe(artistes => {
      this.artistes = artistes;
    });
    console.log(this.id);
  }

  openModif() {
    this.isModifOpen = true;
  }

  closeModif() {
    this.isModifOpen = false;
  }

  updateInfos() {
    console.log("updateInfos");

    let transformedPrix: { categorie: string, nombre: number, valeur: number }[] = this.formEvenement.prix
      .filter(prix => typeof prix.categorie === 'string' && typeof prix.nombre === 'number' && typeof prix.valeur === 'number')
      .map(prix => ({ categorie: prix.categorie, nombre: prix.nombre, valeur: prix.valeur }));

    let transformedArtistes = this.formEvenement.artistes.map((artiste, index) => {
      if (typeof artiste.id === 'number') {
        return [artiste.id, index + 1];
      } else {
        return [];
      }
    }).filter(item => item.length > 0);

    let artistesUpload: {artistes: [number, number][]} = {artistes:
        this.formEvenement.artistes
          .filter(artiste => typeof artiste.id === 'number')
          .map((artiste, index) => [artiste.id, index + 1] as [number, number])
    };

    let lieu_id = this.formEvenement.lieu && typeof this.formEvenement.lieu.id === 'number' ? this.formEvenement.lieu.id : -1;

    let toSend: EvenementUpdate = {
      id: this.formEvenement.id,
      titre: this.formEvenement.titre,
      type: this.formEvenement.type,
      description: this.formEvenement.description,
      date_event: this.formEvenement.date_event,
      lieu_id: lieu_id,
      artistes: transformedArtistes as [[number, number]],
      prix: transformedPrix
    };

    this.evenementService.updateEvenement(toSend).subscribe(updatedEvenement => {
      this.evenement = updatedEvenement;
      this.closeModif();
    }, error => {
      console.error('Error updating evenement', error);
    });
    this.evenementService.updateArtistesEvenement(this.evenement.id, artistesUpload).subscribe(updatedEvenement => {
      this.evenement = updatedEvenement;
    });
    this.evenementService.updatePrixEvenement(toSend).subscribe(updatedEvenement => {
      this.evenement = updatedEvenement;
    });
  }


  supprimeArtiste(nom: string): void {
    console.log('Tentative de suppression de :', nom);
    this.formEvenement.artistes = this.formEvenement.artistes.filter(artiste => artiste.nom !== nom);
    console.log('Artistes après suppression:', this.formEvenement.artistes);
  }

  recupererArtiste(nomArtiste: string) {
    console.log("recupererArtiste")
    let artiste = this.artistesService.artistesValue.find(artiste => artiste.nom === nomArtiste);
    const artisteExistant = this.formEvenement.artistes.find(artiste => artiste.nom === nomArtiste);
    if (artiste && !artisteExistant) {
      this.formEvenement.artistes.push(artiste);
    }
  }

  ajoutePrix(categorie: string, nombre: number, valeur: number) {
    const nouveauPrix: Prix = { categorie, nombre, valeur, evenement_id: this.formEvenement.id, places_restantes:0};
    this.formEvenement.prix.push(nouveauPrix);
  }

  supprimePrix(categorie: string) {
    this.formEvenement.prix = this.formEvenement.prix.filter(prix => prix.categorie !== categorie);
  }

  supprimeEvenement(id: number): void {
    this.evenementService.supprimerEvenement(id).subscribe(() => {
      this.router.navigate(['/evenements']);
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
  reserverEvenement(): void {
    this.router.navigateByUrl('/reserver/' + this.id);
  }

}
