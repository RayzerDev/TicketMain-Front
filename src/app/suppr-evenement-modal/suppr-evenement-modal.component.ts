import {Component, Inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-suppr-evenement-modal',
  standalone: true,
  imports: [
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatDialogTitle
  ],
  templateUrl: './suppr-evenement-modal.component.html',
  styleUrl: './suppr-evenement-modal.component.css'
})
export class SupprEvenementModalComponent {
  constructor(
    public dialogRef: MatDialogRef<SupprEvenementModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { eventId: number }
  ) {}

  cancel(): void {
    this.dialogRef.close(false);
  }

  confirmer(): void {
    this.dialogRef.close(true);
  }
}
