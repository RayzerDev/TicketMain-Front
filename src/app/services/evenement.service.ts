import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {BehaviorSubject, catchError, map, Observable, shareReplay} from "rxjs";
import {ANONYMOUS_EVENEMENT, Evenement, EvenementUpdate, TYPES_EVENEMENT} from "../models/evenement.model";
import {environment} from "../../environments/environment";
import {Lieu} from "../models/lieu.model";

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  private evenementsSubject: BehaviorSubject<Evenement[]> = new BehaviorSubject<Evenement[]>([ANONYMOUS_EVENEMENT]);
  public evenements$: Observable<Evenement[]> = this.evenementsSubject.asObservable();
  private lieuxSubject: BehaviorSubject<Lieu[]> = new BehaviorSubject<Lieu[]>([]);
  public lieux$: Observable<Lieu[]> = this.lieuxSubject.asObservable();

  private evenementSeulSubject: BehaviorSubject<Evenement> = new BehaviorSubject<Evenement>(ANONYMOUS_EVENEMENT);
  public evenementSeul$: Observable<Evenement> = this.evenementSeulSubject.asObservable();

  constructor(private http: HttpClient,
              protected router: Router) {}

  fetchEvenements(type?: string, lieu?: string): Observable<Evenement[]> {
    console.log('fetchEvenements');

    let params = new HttpParams();
    if (type && type !== "noFilter") {
      params = params.append('type', type);
    }
    if (lieu && lieu !== "noFilter") {
      params = params.append('lieu', lieu);
    }

    return this.http.get<any>(`${environment.apiUrl}/api/evenements`, { params, ...httpOptions })
      .pipe(
        map(rep => {
          const evenements = rep.data as Evenement[];
          this.evenementsSubject.next(evenements);
          return evenements;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.evenementsSubject.next([ANONYMOUS_EVENEMENT]);
          throw new Error(`fetchEvenements result : ${err}`)
        })
      );
  }

  fetchLieux(): Observable<Lieu[]> {
    console.log('fetchLieux');
    return this.http.get<any>(`${environment.apiUrl}/api/evenements/lieux`, httpOptions)
      .pipe(
        map(rep => {
          const lieux = rep.data as Lieu[];
          this.lieuxSubject.next(lieux);
          console.log(lieux)
          return lieux;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.lieuxSubject.next([]);
          throw new Error(`fetchLieux result : ${err}`)
        })
      );
  }

  fetchEvenement(id: number): Observable<Evenement> {
    console.log('fetchEvenement');
    return this.http.get<any>(`${environment.apiUrl}/api/evenements/` + id, httpOptions)
      .pipe(
        map(rep => {
          console.log("dans fetchEvenement")
          const evenement = rep.data as Evenement;
          console.log(rep)
          this.evenementSeulSubject.next(evenement);
          return evenement;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.evenementSeulSubject.next(ANONYMOUS_EVENEMENT);
          throw new Error(`fetchEvenement result : ${err}`)
        })
      );
  }

  supprimerEvenement(id: number): Observable<any> {
    console.log('supprimerEvenement');
    return this.http.delete<any>(`${environment.apiUrl}/api/evenements/${id}`, httpOptions)
      .pipe(
        map(rep => {
          console.log(rep);
          return rep;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`supprimerEvenement result : ${err}`)
        })
      );
  }

  updateEvenement(evenement: EvenementUpdate): Observable<Evenement> {
    console.log('updateEvenement');
    console.log(evenement.prix)
    return this.http.put<any>(`${environment.apiUrl}/api/evenements/${evenement.id}`, evenement, httpOptions)
      .pipe(
        map(rep => {
          console.log(rep);
          return rep.data as Evenement;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`updateEvenement result : ${err}`)
        })
      );
  }

  updateArtistesEvenement(evenement: EvenementUpdate): Observable<Evenement> {
    console.log('updateArtistesEvenement');
    console.log(evenement.artistes)
    return this.http.put<any>(`${environment.apiUrl}/api/evenements/${evenement.id}/artistes`, evenement.artistes, httpOptions)
      .pipe(
        map(rep => {
          console.log("artistes : " ,evenement.artistes)
          console.log(rep);
          return rep.data as Evenement;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`updateArtistesEvenement result : ${err}`)
        })
      );
  }

  updatePrixEvenement(evenement: EvenementUpdate): Observable<Evenement> {
    console.log('updatePrixEvenement');
    console.log("prix" , evenement.prix, "id", evenement.id)
    return this.http.post<any>(`${environment.apiUrl}/api/evenements/prix/${evenement.id}`, evenement.prix, httpOptions)
      .pipe(
        map(rep => {
          console.log(rep);
          return rep.data as Evenement;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`updatePrixEvenement result : ${err}`)
        })
      );
  }

  creerEvenement(evenement: EvenementUpdate): Observable<Evenement> {
    console.log('creerEvenement');
    console.log(evenement)
    return this.http.post<any>(`${environment.apiUrl}/api/evenements`, evenement, httpOptions)
      .pipe(
        map(rep => {
          console.log(rep);
          return rep.data as Evenement;
        }),
        catchError(err => {
          console.log(err);
          throw new Error(`creerEvenement result : ${err}`)
        })
      );
  }

  get evenementsValue(): Evenement[] {
    return this.evenementsSubject.value;
  }

  get evenementSeulValue(): Evenement {
    return this.evenementSeulSubject.value;
  }

  get lieuxValue(): Lieu[] {
    return this.lieuxSubject.value;
  }

  get tousLesTypesEvenement(): string[] {
    return TYPES_EVENEMENT;
  }

}
