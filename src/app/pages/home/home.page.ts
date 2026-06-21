import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class HomePage implements OnInit {

  events: any[] = [];

  apiUrl = 'https://api.logicore.my.id/api/events';

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {

    this.http.get<any[]>(this.apiUrl)
      .subscribe({
        next: (res) => {

          console.log('EVENTS:', res);

          this.events = res;
        },

        error: (err) => {

          console.error(err);
        }
      });

  }
}