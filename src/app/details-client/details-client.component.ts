import {Component} from '@angular/core';
import {ANONYMOUS_CLIENT_GESTIONNAIRE, ClientGestionnaire} from "../models/user.model";
import {ActivatedRoute, Router} from "@angular/router";
import {ClientService} from "../services/client.service";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf, NgIf} from "@angular/common";
import {MatButton} from "@angular/material/button";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatOption} from "@angular/material/autocomplete";
import {MatFormField, MatLabel, MatSelect} from "@angular/material/select";
import {MatInput} from "@angular/material/input";
import {MatTab, MatTabGroup} from "@angular/material/tabs";

@Component({
  selector: 'app-details-client',
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardActions,
    NgIf,
    MatButton,
    MatCardTitle,
    NgForOf,
    MatProgressSpinner,
    ReactiveFormsModule,
    FormsModule,
    MatOption,
    MatSelect,
    MatLabel,
    MatFormField,
    MatInput,
    MatTabGroup,
    MatTab
  ],
  templateUrl: './details-client.component.html',
  styleUrl: './details-client.component.css'
})
export class DetailsClientComponent {
  clientGestionnaire: ClientGestionnaire = ANONYMOUS_CLIENT_GESTIONNAIRE;
  formClientGestionnaire: ClientGestionnaire = {...ANONYMOUS_CLIENT_GESTIONNAIRE};
  loading: boolean = true;
  modifOpen: boolean = false;
  error: string = '';
  protected confirmPassword: string = '';

  constructor(private route: ActivatedRoute, private clientService: ClientService,
              private router: Router) {
    const id: number = +(this.route.snapshot.paramMap.get('id') || 0);
    this.clientService.getApiClient(+id)?.subscribe((clientGestionnaire: ClientGestionnaire) => {
      this.clientGestionnaire = clientGestionnaire;
      this.loading = false;
    });
  }

  goBack() {
    this.router.navigateByUrl("/clients")
  }

  openModif() {
    this.modifOpen = true;
    this.formClientGestionnaire = {...this.clientGestionnaire};
  }

  closeModif() {
    this.confirmPassword = '';
    this.error = '';
    this.modifOpen = false;
  }

  updateClient() {
    this.loading = true;
    if (this.formClientGestionnaire.user.password &&
      this.formClientGestionnaire.user.password !== '' &&
      this.formClientGestionnaire.user.password !== this.confirmPassword) {
      this.error = 'Le mot de passe doit être identique à la confirmation.';
      return;
    }
    this.clientService.updateClient(this.clientGestionnaire).subscribe(updatedClient => {
      this.clientGestionnaire = {...updatedClient};
      console.log(this.clientGestionnaire.client);
      this.closeModif();
    }, error => {
      this.error = error.error.message;
      console.error('Error updating client', error);
    });
  }
}
