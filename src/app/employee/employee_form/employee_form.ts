import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';



import { EmployeeService } from '../employee.service';
import { salaryValidator } from '../salary.validator';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './employee_form.html',
  styleUrls: ['./employee_form.css']
})
export class EmployeeFormComponent implements OnInit {

  loading = false;
  errorMessage = '';

  hidePassword = true;


  employeeForm!: FormGroup;
  selectedEmployeeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private dialogRef: MatDialogRef<EmployeeFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      salary: ['', [Validators.required, salaryValidator]],
      password: ['']
    });

    if (this.data) {
      this.selectedEmployeeId = this.data.id;

      this.employeeForm.patchValue({
        name: this.data.name,
        email: this.data.email,
        department: this.data.department,
        salary: this.data.salary
      });

      this.employeeForm.get('password')?.clearValidators();
      this.employeeForm.get('password')?.updateValueAndValidity();
    }
  }


  submit(): void {
    if (this.employeeForm.invalid) return;

    this.loading = true;

    const formValue = this.employeeForm.value;

    if (this.selectedEmployeeId) {
      this.service.updateEmployee(this.selectedEmployeeId, formValue).subscribe({
        next: () => {
          this.loading = false;
          this.dialogRef.close(true);
        },
        error: () => {
          this.errorMessage = 'Update failed';
          this.loading = false;
        }
      });

    }
    else {
      this.service.addEmployee(formValue).subscribe({
        next: () => {
          this.loading = false;
          this.dialogRef.close(true);
        },
        error: () => {
          this.errorMessage = 'Create failed';
          this.loading = false;
        }
      });
    }
  }


  close(): void {
    this.dialogRef.close(false);
  }

  resetForm(): void {
    this.employeeForm.reset();
    this.selectedEmployeeId = null;
  }
}
