import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminDashboardPage implements OnInit {

  totalUsers = 0;
  totalEvents = 0;
  totalTickets = 0;
  totalCheckins = 0;
  totalCertificates = 0;

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit()
  {
    this.loadDashboard();
  }

  loadDashboard()
  {
    this.http.get<any>(
      'https://api.logicore.my.id/api/dashboard'
    )
    .subscribe({

      next: (res) => {

        console.log(res);

        this.totalUsers =
          res.total_users;

        this.totalEvents =
          res.total_events;

        this.totalTickets =
          res.total_tickets;

        this.totalCheckins =
          res.total_checkins;

        this.totalCertificates =
          res.total_certificates;
      },

      error: (err) => {

        console.log(err);
      }

    });
  }
}
