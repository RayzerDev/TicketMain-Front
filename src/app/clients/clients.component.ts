import {Component, ViewChild} from '@angular/core';
import {Router, RouterLink} from "@angular/router";
import {AuthService} from "../services/auth.service";
import {NgForOf, NgIf} from "@angular/common";
import {ClientService} from "../services/client.service";
import {ClientGestionnaire} from "../models/user.model";
import {map, Observable} from "rxjs";
import {
  MatCell, MatCellDef, MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable, MatTableDataSource
} from "@angular/material/table";
import {MatIcon} from "@angular/material/icon";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatSort, MatSortModule, Sort} from "@angular/material/sort";
import {MatPaginator, MatPaginatorModule} from "@angular/material/paginator";

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    NgIf,
    NgForOf,
    MatTable,
    MatIcon,
    RouterLink,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    MatHeaderCell,
    MatCell,
    MatColumnDef,
    MatHeaderCellDef,
    MatCellDef,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    FormsModule,
    MatSortModule,
    MatPaginatorModule
  ],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent {
  @ViewChild(MatSort) sort: MatSort | null = null;
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;

  clientGestionnaire$: Observable<ClientGestionnaire[]>;
  originalData: ClientGestionnaire[] = [];
  lesColonnes = ['id', 'nom', 'prenom', 'role', 'adresse', 'code_postal', 'ville', 'details']
  search: string = "";
  dataSource: MatTableDataSource<ClientGestionnaire> = new MatTableDataSource();

  constructor(private authService: AuthService, private router: Router, private clientService: ClientService) {
    this.clientGestionnaire$ = this.clientService.getApiClients();
    this.clientGestionnaire$.subscribe(clientGestionnaire => {
      this.dataSource.data = clientGestionnaire;
      this.dataSource.sort = this.sort;
      this.originalData = clientGestionnaire;
    });
  }

  ngOnInit(): void {
    const user = this.authService.userValue;
    if (user.role !== 'GESTIONNAIRE' && user.role !== 'ADMIN') {
      this.router.navigate(['/']);
      return;
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  filtreClients() {
    let data = this.originalData;
    this.dataSource.data = data.filter(client =>
      client.client.nom && client.client.nom.toLowerCase().includes(this.search.toLowerCase()));
  }

  sortChange($event: Sort) {
    let data = this.dataSource?.data;
    if (!$event.active) {
      this.dataSource.data = data;
      return;
    }

    this.dataSource.data = data.sort((a: ClientGestionnaire, b: ClientGestionnaire) => {
      const isAsc = $event.direction === 'asc';
      if ($event.direction == "") return compare(a.client.id, b.client.id, true);
      switch ($event.active) {
        case 'nom':
          return compare(a.client.nom, b.client.nom, isAsc);
        case 'ville':
          return compare(a.client.ville, b.client.ville, isAsc);
        case 'role':
          return compare(a.user.role, b.user.role, isAsc);
        case 'id':
          return compare(a.client.id, b.client.id, isAsc);
        default:
          return compare(a.client.id, b.client.id, isAsc);
      }
    });

    function compare(a: string | number, b: string | number, isAsc: boolean) {
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    }
  }
}
