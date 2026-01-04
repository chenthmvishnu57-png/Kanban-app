import { Component, Inject, Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, SimpleSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  constructor(private snackBar: MatSnackBar) {}

  open(message: string, action: string = 'Close', duration: number = 3000): MatSnackBarRef<SimpleSnackBar> {
    return this.snackBar.open(message, action, {
      duration: duration,
    });
  }
}

@Component({
  selector: 'app-snackbar',
  template: '',
})
export class AppSnackbarComponent {
  constructor(private snackbarService: SnackbarService) {}

  showSnackbar(message: string) {
    this.snackbarService.open(message);
  }
}