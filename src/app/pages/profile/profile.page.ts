import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule
  ]
})

export class ProfilePage implements OnInit {

  user: any = null;

  ngOnInit()
  {
    const data = localStorage.getItem('user');

    if(data)
    {
      this.user = JSON.parse(data);

      console.log(
        'USER LOGIN:',
        this.user
      );
    }
  }

  logout()
  {
    localStorage.removeItem('user');

    window.location.href =
      '/pages/auth';
  }
}