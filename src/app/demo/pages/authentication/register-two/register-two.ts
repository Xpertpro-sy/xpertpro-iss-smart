import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-two',
  imports: [],
  templateUrl: './register-two.html',
  styleUrl: './register-two.scss'
})
export class RegisterTwo {
  constructor(
    private router: Router,
  ) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegisterThree() {
    this.router.navigate(['/register-three']);
  }

}
