import {Component, OnInit} from '@angular/core';
import {EvenementService} from "../services/evenement.service";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, Subscription} from "rxjs";
import {ANONYMOUS_USER, User} from "../models/user.model";
import {AuthService} from "../services/auth.service";
import {Evenement} from "../models/evenement.model";
import {MatButton} from "@angular/material/button";
import {ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-details-evenement',
  standalone: true,
  imports: [
    MatButton,
    ReactiveFormsModule
  ],
  templateUrl: './details-evenement.component.html',
  styleUrl: './details-evenement.component.css'
})
export class DetailsEvenementComponent implements OnInit {
  user: User = this.authService.userValue;

  evenement: Evenement = this.evenementService.evenementSeulValue;
  private evenementSubscription: Subscription = new Subscription();
  protected id: number = -1;
  protected isModifOpen: boolean = false;

  constructor(protected evenementService: EvenementService,
              protected authService: AuthService,
              protected router: Router,
              private route: ActivatedRoute) {}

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
      console.log(this.evenement)
    });
    console.log(this.id)
  }

  openModif() {
    this.isModifOpen = true;
  }

  closeModif() {
    this.isModifOpen = false;
  }

  updateEvenement() {
    this.closeModif()
  }

  reserverEvenement(): void {
    this.router.navigateByUrl('/reserver/' + this.id);
  }

}
