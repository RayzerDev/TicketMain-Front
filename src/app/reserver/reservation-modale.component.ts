import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import {Prix} from "../models/prix.model";

@Component({
  selector: 'app-reservation-dialog',
  template: `
    <div class="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-8 dark:bg-gray-200 dark:border-gray-150">
      <ul role="list" class="space-y-5 my-7">
        <li class="flex items-center">
          <div class="flex items-center justify-center w-8 h-8 bg-blue-700 rounded-full text-white text-sm font-medium">-</div>
          <span class="text-base font-normal leading-tight text-gray-900 dark:text-gray-900 ms-3"> Catégorie : {{ data.prix.categorie }}</span>
        </li>
        <li class="flex">
          <div class="flex items-center justify-center w-8 h-8 bg-blue-700 rounded-full text-white text-sm font-medium">-</div>
          <span class="text-base font-normal leading-tight text-gray-900 dark:text-gray-400 ms-3"> Nombre total de places : {{ data.prix.nombre}}</span>
        </li>
        <li class="flex">
          <div class="flex items-center justify-center w-8 h-8 bg-blue-700 rounded-full text-white text-sm font-medium">-</div>
          <span class="text-base font-normal leading-tight text-gray-900 dark:text-gray-400 ms-3"> Places restantes : {{data.prix.places_restantes}}</span>
        </li>
        <li class="flex">
          <div class="flex items-center justify-center w-8 h-8 bg-blue-700 rounded-full text-white text-sm font-medium">-</div>
          <span class="text-base font-normal leading-tight text-gray-900 dark:text-gray-400 ms-3"> Prix unitaire : {{ data.prix.valeur}}</span>
        </li>
      </ul>
      <form (submit)="reserver($event)" >
        <label for="quantite">Quantité:</label>
        <input class="mt-1" type="number" id="quantite" name="quantite" min="1" max="{{data.prix.places_restantes}}">
        <button type="submit" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-900 font-medium rounded-lg text-sm px-5 py-2.5 inline-flex justify-center w-full text-center">Réserver</button>
      </form>
    </div>
  `,
  standalone: true
})
export class ReservationModaleComponent {
  constructor(
    public dialogRef: MatDialogRef<ReservationModaleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { prix: Prix }
  ) {}

  reserver(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const quantiteInput = form.elements.namedItem('quantite') as HTMLInputElement;
    const quantite = Number(quantiteInput.value);
    prixTotal: number = 0;

    if (quantite > 0 && quantite <= this.data.prix.places_restantes) {
      this.prixTotal = quantite * this.data.prix.valeur;
      this.dialogRef.close();
    } else {
      console.log('Quantité invalide');
    }
  }
}
