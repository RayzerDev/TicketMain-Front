import {Component, OnInit} from '@angular/core';
import {ANONYMOUS_CLIENT, ANONYMOUS_USER, Client, User} from "../models/user.model";
import {AuthService} from "../services/auth.service";
import {AsyncPipe} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {filter} from "rxjs";

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [
    AsyncPipe,
    FormsModule
  ],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css'
})
export class ProfilComponent implements OnInit {
  client: Client = this.authService.clientValue;
  formClient: Client = ANONYMOUS_CLIENT;
  user: User = this.authService.userValue;
  isModifFormOpen: boolean = false;

  constructor(protected authService: AuthService) {}

  ngOnInit() {
    this.authService.user$
      .pipe(filter(user => user && user.id !== ANONYMOUS_USER.id)) // Only subscribe when user is not anonymous
      .subscribe(user => {
        this.user = user;
        this.authService.me().subscribe((client: Client) => {
          this.client = client;
          console.log(this.client);
        });
      });
  }

  closeModifForm() {
    this.isModifFormOpen = false;
  }

  openModifForm() {
    this.formClient = {...this.client};
    this.isModifFormOpen = true;
  }

  updateClient() {
    this.authService.updateClient(this.formClient).subscribe(updatedClient => {
      this.client = updatedClient;
      this.closeModifForm();
    }, error => {
      console.error('Error updating client', error);
    });
  }
}
