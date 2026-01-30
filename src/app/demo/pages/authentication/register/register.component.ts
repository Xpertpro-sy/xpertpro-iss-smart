// angular import
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  constructor(
    private router: Router
  ) {}

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegisterTwo() {
    this.router.navigate(['/register-two']);
  }
}
