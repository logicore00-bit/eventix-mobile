import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.page.html',
  styleUrls: ['./certificate.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})

export class CertificatePage implements OnInit {

  ticket: any = null;

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit() {

    this.loadTicket();

  }

  loadTicket() {

    this.http.get(
      'https://api.logicore.my.id/api/latest-ticket'
    )
    .subscribe({

      next: (res: any) => {

        console.log(
          'CERTIFICATE:',
          res
        );

        this.ticket = res;

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  downloadPdf()
  {
    this.http.post<any>(
      'https://api.logicore.my.id/api/generate-certificate',
      {
        user_id:
          this.ticket.registration.user.id,

        event_id:
          this.ticket.registration.event.id
      }
    )
    .subscribe(res => {

      window.open(
        res.url,
        '_blank'
      );

    });
  }

  generateCertificate() {

    if (!this.ticket) {

      alert(
        'Ticket tidak ditemukan'
      );

      return;

    }

    const userId =
      this.ticket.registration.user.id;

    const eventId =
      this.ticket.registration.event.id;

    this.http.post(
      'https://api.logicore.my.id/api/generate-certificate',
      {
        user_id: userId,
        event_id: eventId
      }
    )
    .subscribe({

      next: (res: any) => {

        console.log(
          'CERTIFICATE CREATED:',
          res
        );

        alert(
          'Sertifikat berhasil dibuat'
        );

      },

      error: (err) => {

        console.error(err);

        alert(
          'Gagal membuat sertifikat'
        );

      }

    });

  }

}