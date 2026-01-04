import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from './components/app-input/app-input.component';
import { AppSelectComponent } from './components/app-select/app-select.component';
import { AppSnackbarComponent } from './components/app-snackbar/app-snackbar.component';

@NgModule({
  declarations: [
    AppInputComponent,
    AppSelectComponent,
    AppSnackbarComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    AppInputComponent,
    AppSelectComponent,
    AppSnackbarComponent
  ]
})
export class SharedModule { }