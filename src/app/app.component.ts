import {Component, OnInit} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from "@angular/router";
import {AsyncPipe, NgOptimizedImage} from "@angular/common";
import {User} from "./models/user.model";
import {AuthService} from "./services/auth.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NgOptimizedImage,
    RouterLink,
    AsyncPipe
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'front';
  user: User = this.authService.userValue;
  private userSubscription: Subscription = new Subscription();

  constructor(protected authService: AuthService,
              private router: Router) {}

  ngOnInit() {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.user = user;
    });
  }

  print() {
    console.log(this.user);
  }
}
