import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import {
  RouterModule,
  ActivatedRoute
} from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.page.html',
  styleUrls: ['./event-detail.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})

export class EventDetailPage implements OnInit {

  event: any = null;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    this.http
      .get(`https://api.logicore.my.id/api/events/${id}`)
      .subscribe({

        next: (res: any) => {

          console.log('EVENT DETAIL:', res);

          this.event = res;
        },

        error: (err) => {

          console.error(err);
        }
      });
  }
}