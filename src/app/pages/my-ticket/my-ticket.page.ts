import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-my-ticket',
  templateUrl: './my-ticket.page.html',
  styleUrls: ['./my-ticket.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class MyTicketPage implements OnInit {

  ticket: any = null;

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit() {

    this.http
      .get(
        'https://api.logicore.my.id/api/latest-ticket'
      )
      .subscribe({

        next: (res: any) => {

          this.ticket = res;

          console.log(
            'LATEST TICKET:',
            res
          );
        },

        error: (err) => {

          console.error(err);
        }
      });
  }
}