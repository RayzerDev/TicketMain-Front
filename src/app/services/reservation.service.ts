import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {BehaviorSubject, map, Observable} from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from "./auth.service";
import { Reservation } from "../models/reservation.model";

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private reservationsSubject: BehaviorSubject<Reservation[]> = new BehaviorSubject<Reservation[]>([]);
  public reservations$: Observable<Reservation[]> = this.reservationsSubject.asObservable();

  constructor(private http: HttpClient, private authService: AuthService) {
  }

  getReservationsByClient(clientId: number): Observable<any> {
    const url = `${environment.apiUrl}/api/reservations/client/${clientId}`;
    return this.http.get<any>(url, httpOptions).pipe(
      map(rep => {
        console.log('Client ID : ',clientId);
        const reservations = rep as Reservation[];
        this.reservationsSubject.next(reservations);
        return reservations;
      })
    );
  }

  getReservationsByEvent(eventId: number): Observable<any> {
    const url = `${environment.apiUrl}reservations/event/${eventId}`;
    return this.http.get<any>(url, httpOptions).pipe(
      map(rep => {
        console.log('Rep : ',rep);
        const reservations = rep as Reservation[];
        this.reservationsSubject.next(reservations);
        return reservations;
      })
    );
  }

  createReservation(reservation: any): Observable<any> {
    const url = `${environment.apiUrl}/reservations/`;
    return this.http.post<any>(url, reservation, httpOptions);
  }

  updateReservation(id: number, reservation: any): Observable<any> {
    const url = `${environment.apiUrl}/reservations/${id}`;
    return this.http.put<any>(url, reservation, httpOptions);
  }

  changeReservationStatus(id: number, status: any): Observable<any> {
    const url = `${environment.apiUrl}/reservations/${id}/status`;
    return this.http.put<any>(url, status, httpOptions);
  }

  deleteReservation(id: number): Observable<any> {
    const url = `${environment.apiUrl}/reservations/${id}`;
    return this.http.delete<any>(url, httpOptions);
  }

  getReservationStats(eventId: number): Observable<any> {
    const url = `${environment.apiUrl}/reservations/stats/${eventId}`;
    return this.http.get<any>(url, httpOptions);
  }

  get reservationValues(): Reservation[] {
    return this.reservationsSubject.value;
  }
}
