import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Angular Kanban App';
  isLoggedIn = false;

  constructor(private themeService: ThemeService, private authService: AuthService, private router: Router) {
    console.log('AppComponent loaded');
    this.authService.getAuthState().subscribe(isAuth => {
      this.isLoggedIn = isAuth;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}