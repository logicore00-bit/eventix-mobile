import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {

  name: string = '';
  email: string = '';
  phone: string = '';
  password: string = '';
  confirmPassword: string = '';

  apiUrl = 'https://api.logicore.my.id/api/register';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onRegister() {

    if (this.password !== this.confirmPassword) {
      alert('Konfirmasi password tidak cocok');
      return;
    }

    const data = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      password: this.password
    };

    this.http.post(this.apiUrl, data)
      .subscribe({
        next: (res: any) => {

          console.log('Register Success:', res);

          alert('Register berhasil');

          this.router.navigateByUrl('/pages/auth');
        },

        error: (err) => {

          console.error(err);

          alert(
            err.error?.message || 'Register gagal'
          );
        }
      });
  }
}