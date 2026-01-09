import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <mat-card class="employee-card">
      <mat-card-header>
        <mat-card-title>{{ employee.name }}</mat-card-title>
      </mat-card-header>
      
      <mat-card-content>
        <p><strong>Email:</strong> {{ employee.email }}</p>
        <p><strong>Department:</strong> {{ employee.department }}</p>
        <p><strong>Salary:</strong> ₹{{ employee.salary | currency:'INR':'symbol':'1.0-0' }}</p>
      </mat-card-content>
      
      <mat-card-actions align="end">
        <button mat-button (click)="edit.emit(employee)">Edit</button>
        <button mat-button color="warn" (click)="onDelete()">Delete</button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .employee-card {
      margin: 8px;
      max-width: 300px;
      min-width: 250px;
    }
    
    mat-card-content p {
      margin: 4px 0;
    }
  `]
})
export class EmployeeCardComponent {
  @Input() employee!: any;  // Better: use Employee interface

  @Output() edit = new EventEmitter<any>();
  @Output() remove = new EventEmitter<number>();

  onDelete() {
    this.remove.emit(this.employee.id);
  }
}