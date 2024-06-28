import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ReservationService } from '../services/reservation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {filter, Subscription} from "rxjs";
import {Reservation} from "../models/reservation.model";
import {ANONYMOUS_USER} from "../models/user.model";

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent implements OnInit {
  userRole: string = "";
  protected id: number = -1;
  reservations: Reservation[] = this.reservationService.reservationValues;
  private reservationsSuscription: Subscription = new Subscription();

  constructor(
    private reservationService: ReservationService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }


  ngOnInit(): void {
    this.authService.loadUserFromLocalStorage();

    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'));
    });
    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id))
      .subscribe(user => {
        this.userRole = this.authService.userValue.role;
      });
    console.log('User role: ', this.userRole);
    this.getReservations();

  }

  getReservations(): void {
    let userId: number;

    if (this.userRole == "GESTIONNAIRE" || this.userRole == "ADMIN") {
      // Use the ID from the URL
      userId = this.id;
    } else if (this.userRole == "ACTIF") {
      // Use the user's client ID
      userId = this.authService.userValue.id;
    } else {
      console.error('Invalid user role');
      return;
    }

    console.log('User ID: ', userId)

    this.reservationService.getReservationsByClient(userId).subscribe(() => {
      this.reservations = this.reservationService.reservationValues;
    });
  }

  changeReservationStatus(id: number, status: string): void {
    this.reservationService.changeReservationStatus(id, { status })
      .subscribe(() => this.getReservations());
  }

  updateReservation(id: number, reservation: any): void {
    this.reservationService.updateReservation(id, reservation)
      .subscribe(() => this.getReservations());
  }

  deleteReservation(id: number): void {
    this.reservationService.deleteReservation(id)
      .subscribe(() => this.getReservations());
  }
}
