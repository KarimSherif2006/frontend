import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.authService.login(this.credentials).subscribe({
      next: (response: any) => {
        console.log('Login successful', response);

        // Token
        if (response.token) {
          localStorage.setItem('token', response.token);
        }

        // Role
        const role = response.user?.role || 'user'; // default = user
        localStorage.setItem('role', role);

        // Navigate to products
        this.router.navigate(['/products']);
      },
      error: (error) => {
        console.error('Login failed', error);

        if (error.status === 400) {
          this.errorMessage = 'Invalid email or password. Please check your credentials.';
        } else if (error.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }

        // Clear after 5s
        setTimeout(() => (this.errorMessage = ''), 5000);
      }
    });
  }
}
