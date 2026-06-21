import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-admin-certificate',
  templateUrl: './admin-certificates.page.html',
  styleUrls: ['./admin-certificates.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminCertificatePage implements OnInit {

  events:any[] = [];

  constructor(
    private http: HttpClient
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
      next:(res)=>{
        this.events = res;
      },
      error:(err)=>{
        console.log(err);
      }
    });
  }

  generateCertificate(event:any)
  {
    this.http.get<any[]>(
      `https://api.logicore.my.id/api/participants/${event.id}`
    )
    .subscribe({

      next:(participants)=>{

        participants.forEach((participant:any)=>{

          this.http.post(

            'https://api.logicore.my.id/api/generate-certificate',

            {
              user_id: participant.user.id,
              event_id: event.id
            }

          ).subscribe();
        });

        alert(
          'Generate sertifikat berhasil'
        );
      },

      error:(err)=>{
        console.log(err);
      }

    });
  }
}