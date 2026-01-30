import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-three',
  imports: [],
  templateUrl: './register-three.html',
  styleUrl: './register-three.scss'
})
export class RegisterThree {
  constructor(
    private router: Router,
  ) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
