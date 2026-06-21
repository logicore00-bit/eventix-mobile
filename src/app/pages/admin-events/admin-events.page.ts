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
  selector: 'app-admin-events',
  templateUrl: './admin-events.page.html',
  styleUrls: ['./admin-events.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminEventsPage implements OnInit {

  events: any[] = [];

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}

  ngOnInit()
  {
    this.loadEvents();
  }

  loadEvents()
  {
    this.http.get<any[]>(

      'https://api.logicore.my.id/api/events'

    )
    .subscribe({

      next: (res) => {

        console.log('EVENTS:', res);

        this.events = res;
      },

      error: (err) => {

        console.log(err);
      }

    });
  }

async createEvent()
{
  const formalert =
    await this.alertCtrl.create({

      header: 'Tambah Event',

      inputs: [

        {
          name: 'title',
          placeholder: 'Nama Event'
        },

        {
          name: 'description',
          placeholder: 'Deskripsi'
        },

        {
          name: 'location',
          placeholder: 'Lokasi'
        }

      ],

      buttons: [

        {
          text: 'Batal',
          role: 'cancel'
        },

        {
          text: 'Simpan',

          handler: (data) => {

            const user = JSON.parse(
              localStorage.getItem('user') || '{}'
            );

            console.log(
              'USER LOGIN:',
              user
            );

            this.http.post(

              'https://api.logicore.my.id/api/events',

              {
                title: data.title,
                description: data.description,
                location: data.location,

                start_date:
                  '2026-06-01 08:00:00',

                end_date:
                  '2026-06-01 15:00:00',

                capacity: 100,

                created_by: user.id
              }

            )
            .subscribe({

              next: () => {

                window.alert(
                  'Event berhasil dibuat'
                );

                this.loadEvents();
              },

              error: (err) => {

                console.log(
                  'ERROR EVENT:',
                  err
                );

                alert(
                  JSON.stringify(err.error)
                );
              }

            });

          }

        }

      ]

    });

  await formalert.present();
}

  async editEvent(event:any)
{
  const alert =
    await this.alertCtrl.create({

      header:'Edit Event',

      inputs:[

        {
          name:'title',
          value:event.title
        },

        {
          name:'description',
          value:event.description
        },

        {
          name:'location',
          value:event.location
        }

      ],

      buttons:[

        {
          text:'Batal',
          role:'cancel'
        },

        {
          text:'Update',

          handler:(data)=>{

            this.http.put(

              `https://api.logicore.my.id/api/events/${event.id}`,

              {
                title:data.title,
                description:data.description,
                location:data.location,

                start_date:event.start_date,
                end_date:event.end_date,

                capacity:event.capacity
              }

            )
            .subscribe({

              next:()=>{

                window.alert(
                  'Event berhasil diupdate'
                );

                this.loadEvents();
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

  async deleteEvent(id: number)
  {
    const confirm =
      await this.alertCtrl.create({

        header: 'Hapus Event',

        message:
          'Yakin ingin menghapus event ini?',

        buttons: [

          {
            text: 'Batal',
            role: 'cancel'
          },

          {
            text: 'Hapus',

            handler: () => {

              this.http.delete(

                `https://api.logicore.my.id/api/events/${id}`

              )
              .subscribe({

                next: () => {

                  alert(
                    'Event berhasil dihapus'
                  );

                  this.loadEvents();
                },

                error: (err) => {

                  console.log(err);

                  alert(
                    'Gagal menghapus event'
                  );
                }

              });

            }

          }

        ]

      });

    await confirm.present();
  }

}