import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { MatCardModule } from '@angular/material/card';
import { EmployeeService } from '../employee/employee.service';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    BaseChartDirective,
    MatButtonModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  role: string | null = null;

  employees: any[] = [];   // ✅ FIX 1
  employee: any = null;

  totalEmployees = 0;

  barChartType: ChartType = 'bar';
  barChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Employees per Department' }]
  };

  pieChartType: ChartType = 'pie';
  pieChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [] }]
  };

  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.role = this.authService.getRole();

    if (!this.role) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.role === 'Admin') {
      this.employeeService.getEmployees().subscribe(data => {
        this.employees = data;
        this.totalEmployees = data.length;
        this.prepareCharts(data);
      });
    } else if (this.role === 'Employee') {
      const empId = localStorage.getItem('employeeId');
      if (empId) {
        this.employeeService.getEmployeeById(empId).subscribe(data => {
          this.employee = data;
        });
      }
    }
  }



  prepareCharts(employees: any[]): void {
    const deptMap: Record<string, number> = {};

    employees.forEach(emp => {
      deptMap[emp.department] = (deptMap[emp.department] || 0) + 1;
    });

    const labels = Object.keys(deptMap);
    const values = Object.values(deptMap);

    this.barChartData = {
      labels,
      datasets: [{ data: values, label: 'Employees per Department' }]
    };

    this.pieChartData = {
      labels,
      datasets: [{ data: values }]
    };
  }


  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
