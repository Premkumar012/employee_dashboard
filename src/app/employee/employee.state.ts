import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Employee } from './employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeState {

  private employees$ = new BehaviorSubject<Employee[]>([]);

  constructor(private http: HttpClient) {}

  loadEmployees() {
    this.http
      .get<Employee[]>('http://localhost:3000/employees')
      .subscribe(data => this.employees$.next(data));
  }

  getEmployees() {
    return this.employees$.asObservable();
  }
}
