import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {AuthService} from "./auth.service";
import {catchError, map, Observable, of, switchMap} from "rxjs";
import {environment} from "../../environments/environment";
import {Prix} from "../models/prix.model";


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

  constructor(private http: HttpClient,
              private authService: AuthService) {
  }

  getApiPrix(id : number): Observable<Prix[]> {
    return this.authService.tokenLoaded$.pipe(
      switchMap(tokenLoaded => {
        if (!tokenLoaded) {
          return of([]);
        }

        const url = environment.apiUrl + '/api/evenements/prix/' + id;
        return this.http.get<any>(url, httpOptions)
          .pipe(
            map(res => res.data),
            catchError(err => {
              console.log('Erreur http : ', err);
              return of([]);
            }),
          );
      })
    );
  }
}
