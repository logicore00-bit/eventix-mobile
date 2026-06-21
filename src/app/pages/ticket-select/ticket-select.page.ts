import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {
  ActivatedRoute,
  RouterModule
} from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-ticket-select',
  templateUrl: './ticket-select.page.html',
  styleUrls: ['./ticket-select.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})

export class TicketSelectPage implements OnInit {

  categories: any[] = [];

  selectedTicket: any = null;

  totalPrice = 'Rp0';
  eventId: any;
  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

    ngOnInit() {

      const eventId =
        this.route.snapshot.paramMap.get('id');

      this.eventId = eventId;

      this.http
        .get(
          `https://api.logicore.my.id/api/events/${eventId}/categories`
        )
      .subscribe({

        next: (res: any) => {

          console.log('CATEGORIES:', res);

          this.categories = res;
        },

        error: (err) => {

          console.error(err);
        }
      });
  }

  selectTicket(ticket: any) {

    this.selectedTicket = ticket;

    this.totalPrice =
      'Rp' + Number(ticket.price).toLocaleString('id-ID');
  }
}