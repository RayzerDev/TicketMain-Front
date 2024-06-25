import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {BehaviorSubject, catchError, map, Observable, shareReplay, throwError} from "rxjs";
import {ANONYMOUS_USER, LoginRequest, RegisterRequest, User} from "../models/user.model";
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

  isLoggedIn$: Observable<boolean> = this.user$.pipe(map(user => user.id !== ANONYMOUS_USER.id));
  isLoggedOut$: Observable<boolean> = this.isLoggedIn$.pipe(map(isLoggedIn => !isLoggedIn));

  constructor(private http: HttpClient,
              private router: Router) {}

  login(credential: LoginRequest): Observable<User> {
    console.log(credential);
    return this.http.post<any>(`${environment.apiUrl}/api/login`, credential, httpOptions)
      .pipe(
        map(rep => {
          const user = {...rep.user, jwtToken: rep.authorisation.token};
          this.userSubject.next(user);
          console.log(this.userValue)
          return user;
        }),
        shareReplay(),
        catchError(err => {
          this.userSubject.next(ANONYMOUS_USER);
          throw new Error(`login result : ${err}`)
        })
      );
  }

  register(request: RegisterRequest): Observable<User> {
    console.log(request);
    return this.http.post<any>(`${environment.apiUrl}/api/register`, request, httpOptions)
      .pipe(
        map(rep => {
          const user = {...rep.client, jwtToken: rep.authorisation.token};
          this.userSubject.next(user);
          console.log(this.userValue);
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
    this.router.navigate(['/']);
  }

  me(): Observable<User> {
    return this.http.get<any>(`${environment.apiUrl}/api/me`, httpOptions)
      .pipe(
        map(rep => rep.user),
        catchError(err => throwError(err))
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
}
