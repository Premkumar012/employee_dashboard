import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { Employee } from './employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {

  private api = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) { }

  getEmployees() {
    return this.http.get<any[]>(this.api).pipe(
      catchError(this.handleError)
    );
  }

  getEmployeeById(id: string | number) {
    return this.http.get<any>(`${this.api}/${id}`).pipe(
      catchError(this.handleError)
    );
  }


  addEmployee(emp: any) {
    return this.http.post(this.api, emp).pipe(
      catchError(this.handleError)
    );
  }

  updateEmployee(id: string | number, data: any) {
    return this.http.put(`${this.api}/${id}`, data).pipe(
      catchError(this.handleError)
    );
  }


  deleteEmployee(id: number) {
    return this.http.delete(`${this.api}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Something went wrong!';
    if (error.error instanceof ErrorEvent) {
      message = error.error.message;
    } else {
      message = `Server Error: ${error.status}`;
    }
    return throwError(() => message);
  }
}
