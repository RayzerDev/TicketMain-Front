import { Component } from '@angular/core';
import {ANONYMOUS_CLIENT_GESTIONNAIRE, ClientGestionnaire} from "../models/user.model";
import {ActivatedRoute, Router} from "@angular/router";
import {ClientService} from "../services/client.service";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {NgForOf, NgIf} from "@angular/common";
import {MatButton} from "@angular/material/button";
import {MatProgressSpinner} from "@angular/material/progress-spinner";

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
    MatProgressSpinner
  ],
  templateUrl: './details-client.component.html',
  styleUrl: './details-client.component.css'
})
export class DetailsClientComponent {
  clientGestionnaire: ClientGestionnaire = ANONYMOUS_CLIENT_GESTIONNAIRE;
  loading: boolean = true;
  constructor(private route: ActivatedRoute, private clientService: ClientService,
              private router: Router) {
    const id: number = +(this.route.snapshot.paramMap.get('id') || 0);
    this.loading = true;
    this.clientService.getApiClient(+id)?.subscribe((clientGestionnaire: ClientGestionnaire) => {
      this.clientGestionnaire = clientGestionnaire;
      this.loading = false;
    });
  }

  goBack() {
    this.router.navigateByUrl("/clients")
  }

  modifier(){

  }

}
