import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usersApi = 'http://localhost:3000/users';
  private empApi = 'http://localhost:3000/employees';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {

    return this.http.get<any[]>(`${this.usersApi}?email=${email}&password=${password}`).pipe(
      switchMap(users => {

        if (users.length > 0) {
          const user = users[0];
          localStorage.setItem('token', 'mock-jwt');
          localStorage.setItem('role', user.role);
          localStorage.removeItem('employeeId'); 
          return of(user);
        }

    
        return this.http
          .get<any[]>(`${this.empApi}?email=${email}&password=${password}`)
          .pipe(
            tap(emp => {
              if (emp.length > 0) {
                localStorage.setItem('token', 'mock-jwt');
                localStorage.setItem('role', 'Employee');
                localStorage.setItem('employeeId', emp[0].id);
              }
            })
          );
      })
    );
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getEmployeeId(): string | null {
    return localStorage.getItem('employeeId');
  }
}
