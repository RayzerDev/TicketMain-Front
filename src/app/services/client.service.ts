import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {catchError, map, Observable, of, shareReplay} from "rxjs";
import {ANONYMOUS_CLIENT_GESTIONNAIRE, ClientGestionnaire} from "../models/user.model";
import {environment} from "../../environments/environment";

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

  constructor(private http: HttpClient) {
  }

  getApiClients(): Observable<ClientGestionnaire[]> {
    const url = environment.apiUrl + '/api/clients';
    return this.http.get<any>(url, httpOptions)
      .pipe(
        map(res => res.data),
        shareReplay(),
        catchError(err => {
          console.log('Erreur http : ', err);
          return of([]);
        }),
      );
  }

  getApiClient(id: number): Observable<ClientGestionnaire> {
    const url = environment.apiUrl + `/api/clients/${id}`;
    return this.http.get<any>(url, httpOptions)
      .pipe(
        map(res => res.data),
        catchError(err => {
          console.log('Erreur http : ', err);
          return of(ANONYMOUS_CLIENT_GESTIONNAIRE);
        }),
      );
  }
}
