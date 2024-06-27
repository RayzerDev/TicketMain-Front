import { Component } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {AsyncPipe, NgForOf} from "@angular/common";
import {environment} from "../../environments/environment";
import {Prix} from "../models/prix.model";

@Component({
  selector: 'app-reserver',
  standalone: true,
  imports: [
    AsyncPipe,
    NgForOf
  ],
  templateUrl: './reserver.component.html',
  styleUrl: './reserver.component.css'
})
export class ReserverComponent {
  id : number;
  url : string;
  prix : Prix[];

  constructor(private route: ActivatedRoute) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.url = environment.apiUrl + '/api/evenements/prix/' + this.id;
    this.prix = [];
  }

  ngOnInit(): void {
    fetch(this.url)
      .then((response) => response.json())
      .then(data => {
        this.prix = data;
      });
  }
}
