import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {BehaviorSubject, catchError, map, Observable, of, shareReplay, switchMap} from "rxjs";
import {environment} from "../../environments/environment";
import {Prix} from "../models/prix.model";
import {Lieu} from "../models/lieu.model";
import {Reservation} from "../models/reservation.model";


const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ReserverService {

  private prixSubject = new BehaviorSubject<Prix[]>([]);
  public prix$: Observable<Prix[]> = this.prixSubject.asObservable();

  constructor(private http: HttpClient,
              private authService: AuthService) {
  }

  fetchPrix(id : number): Observable<Prix[]> {
    console.log('fetchPrix');
    return this.http.get<any>(`${environment.apiUrl}/api/evenements/prix/` + id, httpOptions)
      .pipe(
        map(rep => {
          const prix = Object.values(rep) as Prix[]; // Convert the object into an array
          this.prixSubject.next(prix);
          return prix;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.prixSubject.next([]);
          throw new Error(`fetchPrix result : ${err}`)
        })
      );
  }

  get prixValue() {
    return this.prixSubject.value;
  }

  addReservation(reservation : Reservation) {
    return this.http.post<any>(`${environment.apiUrl}/api/reservations/`, reservation, httpOptions)
      .pipe(
        map(rep => {
          console.log(rep);
          return rep;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`addReservation result : ${err}`)
        })
      );
  }
}
