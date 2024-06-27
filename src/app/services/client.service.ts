import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {catchError, map, Observable, of, shareReplay, switchMap} from "rxjs";
import {ANONYMOUS_CLIENT_GESTIONNAIRE, ClientGestionnaire} from "../models/user.model";
import {environment} from "../../environments/environment";
import {AuthService} from "./auth.service";

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  constructor(private http: HttpClient,
              private authService: AuthService) {
  }

  getApiClients(): Observable<ClientGestionnaire[]> {
    return this.authService.tokenLoaded$.pipe(
      switchMap(tokenLoaded => {
        if (!tokenLoaded) {
          return of([]);
        }

        const url = environment.apiUrl + '/api/clients';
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

  getApiClient(id: number): Observable<ClientGestionnaire> {
    const url = environment.apiUrl + `/api/clients/${id}`;

    return this.authService.tokenLoaded$.pipe(
      switchMap(tokenLoaded => {
        if (!tokenLoaded) {
          return of(ANONYMOUS_CLIENT_GESTIONNAIRE);
        }
        return this.http.get<any>(url, httpOptions)
          .pipe(
            map(res => res.data),
            catchError(err => {
              console.log('Erreur http : ', err);
              return of(ANONYMOUS_CLIENT_GESTIONNAIRE);
            }),
          );
      })
    );
  }
}
