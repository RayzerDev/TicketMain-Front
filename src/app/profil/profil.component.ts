import {Component, OnInit} from '@angular/core';
import {ANONYMOUS_CLIENT, Client, User} from "../models/user.model";
import {AuthService} from "../services/auth.service";
import {AsyncPipe} from "@angular/common";
import {FormsModule} from "@angular/forms";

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

  constructor(protected authService: AuthService) {
    this.authService.me();
    console.log(this.client)
  }

  ngOnInit() {
    this.authService.me().subscribe((client: Client) => {
      this.client = client;
      this.user = this.authService.userValue;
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
