import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {
  RouterModule,
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})

export class PaymentPage implements OnInit {

  selectedPayment = 'qris';

  eventId: any;
  categoryId: any;
  seat: any;

  category: any = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {

    this.eventId =
      this.route.snapshot.paramMap.get('eventId');

    this.categoryId =
      this.route.snapshot.paramMap.get('categoryId');

    this.seat =
      this.route.snapshot.paramMap.get('seat');

    this.http
      .get<any[]>(
        `https://api.logicore.my.id/api/events/${this.eventId}/categories`
      )
      .subscribe({

        next: (res) => {

          this.category =
            res.find(
              item => item.id == this.categoryId
            );

          console.log(
            'CATEGORY:',
            this.category
          );
        },

        error: (err) => {

          console.error(err);
        }
      });
  }

bayar() {

  const user = JSON.parse(
    localStorage.getItem('user') || '{}'
  );

  console.log('USER LOGIN:', user);

  this.http.post(
    'https://api.logicore.my.id/api/register-event',
    {
      user_id: user.id,
      event_id: this.eventId,
      category_id: this.categoryId,
      seat: this.seat
    }
  )
  .subscribe({

    next: (res: any) => {

      const registrationId =
        res.registration.id;

      this.http.post(
        'https://api.logicore.my.id/api/generate-ticket',
        {
          registration_id:
            registrationId
        }
      )
      .subscribe({

        next: (ticket: any) => {

          console.log(
            'TICKET:',
            ticket
          );

          this.router.navigate([
            '/pages/my-ticket'
          ]);
        },

        error: (err) => {

          console.error(err);
        }
      });
    },

    error: (err) => {

      console.error(err);
    }
  });
  }
}