import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError, BehaviorSubject } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly AUTH_KEY = 'auth_token';
  private readonly API_URL = 'http://localhost:3001';
  private authState = new BehaviorSubject<boolean>(this.isAuthenticated());

  constructor(private http: HttpClient) { }

  getAuthState(): Observable<boolean> {
    return this.authState.asObservable();
  }

  login(username: string, password: string): Observable<void> {
    console.log('Attempting login for:', username);
    return this.http.get<any[]>(`${this.API_URL}/users`).pipe(
      map(users => {
        console.log('Fetched users:', users);
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
          localStorage.setItem(this.AUTH_KEY, JSON.stringify(user));
          console.log('Login successful for:', user);
          this.authState.next(true);
          return;
        } else {
          console.log('User not found');
          throw new Error('Invalid credentials');
        }
      }),
      catchError(error => {
        console.error('Login error:', error);
        return throwError('Invalid credentials');
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    this.authState.next(false);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.AUTH_KEY);
  }

  getCurrentUser(): any {
    const user = localStorage.getItem(this.AUTH_KEY);
    return user ? JSON.parse(user) : null;
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }
}