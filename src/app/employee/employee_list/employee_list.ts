import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { EmployeeService } from '../employee.service';
import { EmployeeFormComponent } from '../employee_form/employee_form';
import { SearchBarComponent } from '../../search_bar/search_bar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';



export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  salary: number;
}

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    SearchBarComponent,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './employee_list.html',
  styleUrls: ['./employee_list.css']
})
export class EmployeeListComponent implements OnInit, AfterViewInit {

  loading = false;
  errorMessage: string | null = null;

  totalEmployees = 0;
  totalDepartments = 0;
  averageSalary = 0;
  activePercentage = 100;



  displayedColumns: string[] = ['name', 'email', 'department', 'salary', 'actions'];
  dataSource = new MatTableDataSource<Employee>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private dialog: MatDialog,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data: Employee, filter: string) => {
      const search = filter.trim().toLowerCase();
      return (
        data.name?.toLowerCase().includes(search) ||
        data.email?.toLowerCase().includes(search) ||
        data.department?.toLowerCase().includes(search)
      );
    };
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.dataSource.data = employees;

        this.totalEmployees = employees.length;

        const departments = new Set(
          employees.map(emp => emp.department)
        );
        this.totalDepartments = departments.size;

        const totalSalary = employees.reduce(
          (sum, emp) => sum + Number(emp.salary || 0),
          0
        );

        this.averageSalary = this.totalEmployees
          ? Math.round(totalSalary / this.totalEmployees)
          : 0;

        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err;
        this.loading = false;
      }
    });
  }



  onSearch(searchTerm: string): void {
    const filterValue = searchTerm.trim().toLowerCase();
    this.dataSource.filter = filterValue;

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openForm(employee?: Employee): void {
    const dialogRef = this.dialog.open(EmployeeFormComponent, {
      width: '480px',
      maxWidth: '95vw',
      data: employee ?? null,
      disableClose: true 
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) { 
        this.loadEmployees();
      }
    });
  }

  delete(id: number): void {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    this.loading = true;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.loadEmployees();
      },
      error: (err) => {
        this.errorMessage = 'Failed to delete employee';
        console.error(err);
        this.loading = false;
      }
    });
  }
}