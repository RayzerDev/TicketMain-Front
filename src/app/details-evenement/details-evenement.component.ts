import {Component, OnInit} from '@angular/core';
import {EvenementService} from "../services/evenement.service";
import {ActivatedRoute, Router} from "@angular/router";
import {filter, Subscription} from "rxjs";
import {ANONYMOUS_USER} from "../models/user.model";
import {AuthService} from "../services/auth.service";
import {Evenement} from "../models/evenement.model";

@Component({
  selector: 'app-details-evenement',
  standalone: true,
  imports: [],
  templateUrl: './details-evenement.component.html',
  styleUrl: './details-evenement.component.css'
})
export class DetailsEvenementComponent implements OnInit {

  evenement: Evenement = this.evenementService.evenementSeulValue;
  private evenementSubscription: Subscription = new Subscription();
  protected id: number = -1;

  constructor(protected evenementService: EvenementService,
              protected authService: AuthService,
              protected router: Router,
              private route: ActivatedRoute) {
  }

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
  }

}
