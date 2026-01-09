import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, MatInputModule],
  template: `
    <mat-form-field appearance="outline" style="width:100%">
      <input
        matInput
        placeholder="Search employees..."
        [(ngModel)]="query"
        (ngModelChange)="onSearch()" />
    </mat-form-field>
  `
})
export class SearchBarComponent {
  query = '';

  @Output() search = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.query);   
  }
}