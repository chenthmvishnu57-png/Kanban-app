import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input',
  template: `
    <div class="input-container">
      <label [for]="inputId">{{ label }}</label>
      <input
        [id]="inputId"
        [type]="type"
        [placeholder]="placeholder"
        [(ngModel)]="value"
        (ngModelChange)="onChange($event)"
        class="input-field"
      />
    </div>
  `,
  styles: [`
    .input-container {
      margin-bottom: 16px;
    }
    .input-field {
      width: 100%;
      padding: 8px;
      box-sizing: border-box;
    }
  `]
})
export class AppInputComponent {
  @Input() label!: string;
  @Input() inputId!: string;
  @Input() type: string = 'text';
  @Input() placeholder!: string;
  @Input() value!: string;

  onChange(value: string) {
    this.value = value;
  }
}