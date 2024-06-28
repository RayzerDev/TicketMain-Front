import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {AsyncPipe, NgForOf} from "@angular/common";
import {ReserverService} from "../services/reserver.service";
import {filter, Subscription} from "rxjs";
import {Prix} from "../models/prix.model";
import {AuthService} from "../services/auth.service";
import {ANONYMOUS_USER} from "../models/user.model";
import { MatDialog } from '@angular/material/dialog';
import {ReservationModaleComponent} from "./reservation-modale.component";

@Component({
  selector: 'app-reserver',
  standalone: true,
  imports: [
    AsyncPipe,
    NgForOf
  ],
  templateUrl: './reserver.component.html',
  styleUrl: './reserver.component.css'
})
export class ReserverComponent implements OnInit{
  id : number;
  prixes: Prix[] = this.reserverService.prixValue;
  private prixesSubscription: Subscription = new Subscription();

  constructor(private dialog: MatDialog, private route: ActivatedRoute, private reserverService : ReserverService, protected authService : AuthService) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

  }


  ngOnInit(): void {
    this.authService.loadUserFromLocalStorage();
    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))

      .subscribe(user => {
        console.log(this.authService.userValue)
        this.reserverService.fetchPrix(this.id).subscribe(prix => {
          this.prixes = prix;
          console.log(this.prixes)
        });
      });
  }

  reserver(prix: Prix): void {
    this.dialog.open(ReservationModaleComponent, {
      data: { prix: prix }
    });
  }
}
