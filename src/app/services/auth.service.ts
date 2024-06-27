import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {BehaviorSubject, catchError, map, Observable, shareReplay} from "rxjs";
import {ANONYMOUS_CLIENT, ANONYMOUS_USER, Client, LoginRequest, User} from "../models/user.model";
import {Router} from "@angular/router";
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
export class AuthService {

  private userSubject: BehaviorSubject<User> = new BehaviorSubject<User>(ANONYMOUS_USER);
  public user$: Observable<User> = this.userSubject.asObservable();
  public clientSubject: BehaviorSubject<Client> = new BehaviorSubject<Client>(ANONYMOUS_CLIENT);
  tokenLoaded$: Observable<boolean> = this.user$.pipe(map(user => !!user.jwtToken));
  public client$: Observable<Client> = this.clientSubject.asObservable();

  isLoggedIn$: Observable<boolean> = this.user$.pipe(map(user => user.id !== ANONYMOUS_USER.id));
  isClient$: Observable<boolean> = this.user$.pipe(map(user  => user.id !== ANONYMOUS_USER.id && user.role !== 'ADMIN' && user.role !== 'GESTIONNAIRE'));
  isGestionnaire$: Observable<boolean> = this.user$.pipe(map(user  => user.id !== ANONYMOUS_USER.id && user.role == 'ADMIN' || user.role == 'GESTIONNAIRE'));

  constructor(private http: HttpClient,
              protected router: Router) {}

  login(credential: LoginRequest): Observable<User> {
    console.log(credential);
    return this.http.post<any>(`${environment.apiUrl}/api/login`, credential, httpOptions)
      .pipe(
        map(rep => {
          const user = {...rep.data.user, jwtToken: rep.authorisation.token};
          this.userSubject.next(user);
          console.log(this.userValue)
          this.storeUser(user);
          return user;
        }),
        shareReplay(),
        catchError(err => {
          this.userSubject.next(ANONYMOUS_USER);
          throw new Error(`login result : ${err}`)
        })
      );
  }

  register(request: Client): Observable<User> {
    console.log(request);
    return this.http.post<any>(`${environment.apiUrl}/api/register`, request, httpOptions)
      .pipe(
        map(rep => {
          const user = {...rep.data.user, jwtToken: rep.authorisation.token};
          this.userSubject.next(user);
          console.log(this.userValue);
          this.storeUser(user);
          return user;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err);
          this.userSubject.next(ANONYMOUS_USER);
          throw new Error(`register result : ${err}`)
        })
      );
  }

  logout(): void {
    console.log("logout");
    this.http.post<any>(`${environment.apiUrl}/api/logout`, {}, httpOptions)
      .pipe()
      .subscribe();
    this.userSubject.next(ANONYMOUS_USER);
    this.deleteUser();
    this.router.navigate(['/']);
  }

  me(): Observable<Client> {
    console.log("me");
    return this.http.get<any>(`${environment.apiUrl}/api/me`, httpOptions)
      .pipe(
        map(rep => {
          const client = {...rep.data.client};
          this.clientSubject.next(client);
          console.log("client value", this.clientValue);
          return client;
        }),
        shareReplay(),
        catchError(err => {
          console.log(err); // Log the error object to the console
          this.clientSubject.next(ANONYMOUS_CLIENT);
          throw new Error(`me result : ${err.message || JSON.stringify(err)}`) // Include the error message or stringify the error object in the thrown error
        })
      );
  }

  updateClient(request: Client): Observable<Client> {
    return this.http.put<any>(`${environment.apiUrl}/api/me`, request, httpOptions)
      .pipe(
        map(rep => {
          const client = {...rep.data.client};
          this.clientSubject.next(client);
          console.log("client value", this.clientValue);
          return client;
        }),
        shareReplay(),
        catchError(err => {
          console.error('Error updating client', err);
          throw err;
        })
      );
  }

  refreshToken(): Observable<User> {
    return this.http.post<any>(`${environment.apiUrl}/refresh`, {}, httpOptions)
      .pipe(
        map(rep => {
          const user = {...rep.user, jwtToken: rep.authorisation.token};
          this.userSubject.next(user);
          return user;
        }),
        catchError(err => {
          this.userSubject.next(ANONYMOUS_USER);
          throw new Error(`refreshToken result : ${err}`)
        })
      );
  }

  get userValue(): User {
    return this.userSubject.value;
  }

  get clientValue(): Client {
    return this.clientSubject.value;
  }

  storeUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  deleteUser(): void {
    localStorage.removeItem('user');
  }

  loadUserFromLocalStorage(): void {
    if (typeof localStorage !== 'undefined') {
      const userItem = localStorage.getItem('user');
      if (userItem !== null) {
        const user: User = JSON.parse(userItem);
        if (user) {
          this.userSubject.next(user);
          if (user.id !== ANONYMOUS_USER.id) {
            this.me().subscribe();
          }
        }
      }
    }
  }
}
