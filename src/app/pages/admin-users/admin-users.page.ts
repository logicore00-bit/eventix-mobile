import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonicModule,
  AlertController
} from '@ionic/angular';

import { RouterModule } from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.page.html',
  styleUrls: ['./admin-users.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminUsersPage implements OnInit {

  users:any[] = [];

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}

  ngOnInit()
  {
    this.loadUsers();
  }

  loadUsers()
  {
    this.http.get<any[]>(

      'https://api.logicore.my.id/api/users'

    )
    .subscribe({

      next:(res)=>{

        console.log(
          'USERS:',
          res
        );

        this.users = res;
      },

      error:(err)=>{

        console.log(err);
      }

    });
  }

  async deleteUser(id:number)
  {
    const alert =
      await this.alertCtrl.create({

        header:'Hapus User',

        message:
          'Yakin ingin menghapus user ini?',

        buttons:[

          {
            text:'Batal',
            role:'cancel'
          },

          {
            text:'Hapus',

            handler:()=>{

              this.http.delete(

                `https://api.logicore.my.id/api/users/${id}`

              )
              .subscribe({

                next:()=>{

                  this.loadUsers();
                },

                error:(err)=>{

                  console.log(err);
                }

              });

            }

          }

        ]

      });

    await alert.present();
  }

}