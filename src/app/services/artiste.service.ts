import { Injectable } from '@angular/core';
import {Artiste, GENRES_ARTISTE} from "../models/artiste.model";
import {BehaviorSubject, catchError, map, Observable, shareReplay} from "rxjs";
import {Lieu} from "../models/lieu.model";
import {environment} from "../../environments/environment";
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class ArtisteService {

  private artistesSubject: BehaviorSubject<Artiste[]> = new BehaviorSubject<Artiste[]>([]);
  public artistes$: Observable<Artiste[]> = this.artistesSubject.asObservable();

  constructor(private http: HttpClient,
              protected router: Router) { }

  get genresArtiste(): string[] {
    return GENRES_ARTISTE;
  }

  fetchArtistes(): Observable<Artiste[]> {
    console.log('fetchArtistes');
    return this.http.get<any>(`${environment.apiUrl}/api/evenements/artistes`, httpOptions)
      .pipe(
        map(rep => {
          const artistes = rep.data as Artiste[];
          this.artistesSubject.next(artistes);
          console.log(artistes)
          return artistes;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.artistesSubject.next([]);
          throw new Error(`fetchArtistes result : ${err}`)
        })
      );
  }

  get artistesValue(): Artiste[] {
    return this.artistesSubject.value;
  }
}
