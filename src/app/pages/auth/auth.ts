import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
@Component({
  selector: 'app-auth',
  imports: [
    ButtonModule,
    InputTextModule,
    PasswordModule,
    RouterModule
  ],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  constructor(private route: ActivatedRoute) {}
  public mode: 'login' | 'signup' = 'login';

  ngOnInit() { this.mode = this.route.snapshot.data['mode'];  }

}
