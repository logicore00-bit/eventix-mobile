import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AuthPage {

  login: string = '';
  password: string = '';

  apiUrl = 'https://api.logicore.my.id/api/login';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onLogin() {

  const data = {
    login: this.login,
    password: this.password
  };

  this.http.post(this.apiUrl, data)
    .subscribe({

      next: (res: any) => {

        console.log(
          'Login Success:',
          res
        );

        localStorage.setItem(
          'user',
          JSON.stringify(res.user)
        );

        if(res.user.role === 'admin')
        {
          this.router.navigateByUrl(
            '/pages/admin-dashboard'
          );
        }
        else
        {
          this.router.navigateByUrl(
            '/pages/home'
          );
        }

      },

      error: (err) => {

        console.log(
          'ERROR FULL:',
          err
        );

        alert(
          err.error?.message ||
          'Login gagal'
        );

      }

    });
  }
}