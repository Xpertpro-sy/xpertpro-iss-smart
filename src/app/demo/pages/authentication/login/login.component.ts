// angular import
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  goToForgotYourPassword() {
    this.router.navigate(['/forgot-your-password']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
