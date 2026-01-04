import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-select',
  template: `
    <div class="form-group">
      <label [for]="id">{{ label }}</label>
      <select [id]="id" [(ngModel)]="selectedValue" class="form-control">
        <option *ngFor="let option of options" [value]="option.value">{{ option.label }}</option>
      </select>
    </div>
  `,
  styles: [`
    .form-group {
      margin-bottom: 1rem;
    }
  `]
})
export class AppSelectComponent {
  @Input() options: { value: string; label: string }[] = [];
  @Input() label: string = '';
  @Input() id: string = '';
  selectedValue: string = '';
}