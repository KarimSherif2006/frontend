import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class SignupComponent {
  user = { name: '', email: '', password: '', role: 'customer' };
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  signup(): void {
    this.authService.signup(this.user).subscribe({
      next: (response) => {
        console.log('Signup successful', response);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Signup failed', error);
        if (error.status === 400) {
          this.errorMessage = 'Invalid data or email already exists. Please check your information.';
        } else if (error.status === 500) {
          this.errorMessage = 'Server error. Please try again later.';
        } else {
          this.errorMessage = 'Signup failed. Please try again.';
        }
        // Clear error message after 5 seconds
        setTimeout(() => this.errorMessage = '', 5000);
      }
    });
  }
}
